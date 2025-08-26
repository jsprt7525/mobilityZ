export const CONSTANTS = {
    required: 'required',
    pattern: 'pattern',
    minLength: 'minLength',
    noWhiteSpace: 'noWhiteSpace',
    passwordPattern: '^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*?#^&])[A-Za-z\\d@$!#^%*?&]+$',
    emailPattern: '^[\\w\\.\\-\\+]{1,}@{1}[\\w\\-]{1,}(\\.{1,4}[\\w\\-]{1,4}){1,}$',
    onlyStringPattern: '^[a-zA-Z\s ]+$',
    match: 'confirmPasswordValidator',
    primaryColorVariable: '--m-primary-color',
    secondaryColorVariable: '--m-text-color',
    
    // File upload
    acceptedFiles: ".pdf, .jpg, .png, .doc, .csv",
    maxFileSize: 10485760, // 10 MB
    document: "document",

    //Document Table action
    view: 'view',
    delete: 'delete',

    // Application navigation urls
    development: "https://mobilityz.ditstekdemo.com/auth/login",
    adminStaging: "https://devadmin.mobilityzhealth.com/auth/login",
    adminProduction : "https://admin.mobilityz.co/auth/login"
}
