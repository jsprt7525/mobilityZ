import { CONSTANTS } from "./app-constants";
import { StorageService } from "../services/storage/storage.service";

// This function is loading the translation JSON files and setting the default language of app
// as the default browser language before the actual app bootstraps!

export function initializeApp(_storage: StorageService) {
    return () => {
        const color = _storage.get('color');
        if (color) {
            document.documentElement.style.setProperty(CONSTANTS.primaryColorVariable, color.primary);
            document.documentElement.style.setProperty(CONSTANTS.secondaryColorVariable, color.secondary);
        }
    }
}