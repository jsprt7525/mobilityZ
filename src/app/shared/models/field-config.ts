export interface FieldConfig {
    key: string;
    type: string;
    value?: string;
    validations?: any;
    label?: string;
    placeholder?: string;
    errorMessage?: any;
    emailPatternValidation?: string;
    class?: string;
    maskPattern?: string;
    readonly?: boolean;
    options?: any[];
    mode?: string;
    multiple?: boolean;
    paste?: boolean;
    style?: any,
    maxLength?: number;
    maxDate? : Date
    index?: number
}

export interface SectionConfig {
    sectionHeading: string,
    key?: string
    configs: Array<FieldConfig>;
}