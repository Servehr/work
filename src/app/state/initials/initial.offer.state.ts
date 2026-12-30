import { Profile } from "../models/profile";
import { UserResponse } from "../response/UserResponse";


interface IOffer {

    offer: any
    offerDetail: any
}

export const OfferInitialState: IOffer = 
{
    offer: null,
    offerDetail: null
}
