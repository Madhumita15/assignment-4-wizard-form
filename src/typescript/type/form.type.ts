export interface PersonalInfoType{
    firstname: string
    lastname: string
    email: string
    phone?: string
}

export interface AddressInfoType{
    presentaddress: string
    city: string
    state?: string
}
export interface AcademicInfoType{
    marks: string
    department?:string
    institute: string
    degree: string


}