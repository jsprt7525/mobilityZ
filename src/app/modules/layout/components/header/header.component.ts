import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { MenuItem, MessageService, } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { OverlayPanel } from 'primeng/overlaypanel';
import { filter } from 'rxjs';
import { HelperService } from '../../../../core/helpers/helper.service';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { URL_ROUTES, pageTitles } from '../../../../core/utils/url-routes';
import { MChangePasswordComponent } from '../../../../shared/components/change-password/change-password.component';
import { SocketService } from '../../../../shared/services/socket/socket.service';
import { MAuthApiService } from '../../../authentication/services/auth/auth-api.service';
import { ControlsService } from '../../../../shared/services/controls/controls.service';
import { AgoraService } from '../../../../shared/services/agora/agora.service';

@Component({
    selector: 'm-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    providers: [MessageService]
})

export class HeaderComponent extends Unsubscriber implements OnInit {
    @ViewChild('op') myOverlayPanel!: OverlayPanel;
    @ViewChild('audio') audio!: ElementRef;
    items: MenuItem[] | undefined;
    ref: DynamicDialogRef | undefined;
    nameInitials!: string;
    userData: any;
    userRole = '30010'
    pageTitle!: string
    profilePic: string;
    socketId: string = '';
    notifications: any[] = [];
    isVisible!: boolean;
    role: string = APP_ROLES[this._store.getRole()];
    disableOptions: boolean = false;
    videoCallStatus: string = '';
    constructor(
        private _helper: HelperService,
        private _store: StorageService,
        private _dialog: DialogService,
        private _router: Router,
        private _common: CommonService,
        private _http: MAuthApiService,
        private _socket: SocketService,
        private _controls: ControlsService,
        private _message: MessageService,
        private _agora: AgoraService
    ) {
        super();
        this.subscription.add(this._agora.videoStatus$.subscribe({
            next: (res) => {
                this.menuBarItems(true)
            }
        }))
        this.userData = this._store.getUserData();
        this.profilePic = this.userData?.profile_pic;
        //set page title based on route
        _router.events.pipe(
            filter((event): event is NavigationEnd => event instanceof NavigationEnd)).subscribe(event => {
                const urlArray = event.urlAfterRedirects.split('/').join('-').split('main-');
                this.pageTitle = pageTitles[urlArray[urlArray.length - 1]];
            });

        this.subscription.add(this._controls.disableSidebarHeader$.subscribe((data: any) => {
            if (data == true) {
                this.disableOptions = true;
            } else this.disableOptions = false;
        }))
    }

    ngOnInit() {
        this.videoCallStatus = this.getVideoStatus;
        //get name initials
        if (!this.profilePic) this.nameInitials = this._common.getInitials(this.userData?.name);
        this.updateProfilePic();
        this.menuBarItems();
        this.getNotifications(this.userData?.userId);
        this.getNewNotification();
        this.getNotificationReadResponse();
    }

    // Get all notifications
    getNotifications(id: string) {
        this.subscription.add(this._http.getAllNotifications(id).subscribe({
            next: (res: any) => {
                const notifications = res.data.data;
                this.notificationResponseModify(notifications);
            },
            error: (err: any) => {
                this.notifications = [];
            }
        }));
    }


    notificationResponseModify(data: any) {
        let notifications = data;
        let maxCountMap = new Map();
        for (let notification of notifications) {
            if (notification.screen === "chat") {
                let key = notification.senderId + "-" + notification.screen;
                if (!maxCountMap.has(key) || notification.notificationCount > maxCountMap.get(key).notificationCount) {
                    maxCountMap.set(key, notification);
                }
            }
        }

        this.notifications = notifications.filter((notification: any) => {
            if (notification.screen === "chat") {
                let key = notification.senderId + "-" + notification.screen;
                return maxCountMap.has(key) && maxCountMap.get(key).notificationCount === notification.notificationCount;
            }
            return true;
        });
    }

    // Get new notification
    getNewNotification() {
        this.subscription.add(this._socket.getNewNotification.subscribe((data: any) => {
            this.notifications = this.notifications.filter(message => !(message.senderId === data.senderId && message.screen === "chat"));
            this.notifications.unshift(data);
            this.show(data.message);
            const audioPlayer: HTMLAudioElement = this.audio.nativeElement;
            audioPlayer.play();
            setTimeout(() => {
                audioPlayer.currentTime = 0;
                audioPlayer.pause();
            }, 1000);
        }));
    }

    show(notification: string) {
        this._message.add({ severity: 'info', summary: 'New Notification', detail: notification, icon: 'pi pi-bell' });
    }

    // notification read emit to socket
    onReadNotification(notification: any) {
        this._socket.notificationRead({ id: notification.id, uid: this.userData?.userId });
        this.redirectTo(notification.screen, notification.senderId);
        this.myOverlayPanel.hide();
    }

    // Get notification read response and refresh all notifications
    getNotificationReadResponse() {
        this.subscription.add(this._socket.getNotificationRead.subscribe((data: any) => {
            this.notificationResponseModify(data.data);
        }));
    }

    // redirect to screen on notification click
    redirectTo(screen: string, receiverId: string, appointmentId?: string) {
        const route = this._router.url;
        if (screen === 'chat' && this.role === 'doctor')
            this._router.navigate(['main/patient/patientsDetail'], { state: { userId: receiverId, appointmentId: appointmentId } });
        else if (screen === 'chat' && this.role === 'patient')
            this._router.navigate(['main/appointments/doctorInfo'], { state: { userId: receiverId, appointmentId: appointmentId } });
        else if (route == '/main/appointments') this._helper.redirectNotification.next(0);
        else {
            this._router.navigateByUrl('/main/appointments');
            this._store.save('current-screen', 0);
        }
    }

    // Logout
    onLogout() {
        this._http.onLogout().subscribe({
            next: (res: any) => {
                this._socket.onDisconnect();
                this._store.clear();
                this._router.navigate([URL_ROUTES.root]);
            }
        });
    }

    // update name initials and profile pic 
    updateProfilePic() {
        this._helper.updateProfilePic$.subscribe((data: any) => {
            const userData = this._store.getEncryptedData(StorageKeys.userInfo);
            if (data.length == 2) {
                this.nameInitials = data;
                this.userData.name = userData.name;
                return
            }
            this.profilePic = data;
            userData.profile_pic = data;
            this._store.setEncryptedData(StorageKeys.userInfo, userData);
        });
    }

    // menu bar items
    menuBarItems(isDisable?: boolean) {
        const isdisable = isDisable ? isDisable : (this.videoCallStatus == 'active') || (this.videoCallStatus == 'hide')
        this.items = [
            {
                label: 'My Profile',
                icon: 'pi pi-user',
                routerLink: "profile",
                command: () => {
                    this.isSidebarClicked();
                }
            },
            {
                label: 'Change Password',
                icon: 'pi pi-lock',
                //Open Dialog box
                command: () => {
                    this.ref = this._dialog.open(MChangePasswordComponent, {
                        header: 'Change Password',
                        width: '400px',
                        modal: true,
                        closable: false,
                        contentStyle: { paddingTop: '10px' }
                    });
                }
            },
            {
                label: 'Log Out',
                icon: 'pi pi-sign-out',
                disabled: isdisable,
                command: () => {
                    this.onLogout()
                }
            }
        ];
    }

    isSidebarClicked() {
        let videoStatus = this._store.getVideoStatus();
        if (videoStatus == 'active') this._store.setVideoStatus('hide');
    }

    get getVideoStatus() {
        return this._store.getVideoStatus();
    }
}
