export interface Profile 
{    
    user: {
        firstname: string
        surname: number
        profilePicture: string
    },
    staff: {
        firstname: string
        surname: string
        role: string
        department: string
    },
    dashboard: any
}