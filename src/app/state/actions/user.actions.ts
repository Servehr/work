import { createAction, props } from "@ngrx/store";
import { ACTION_ON_USER, ASSIGN_USER_ROLE, CREATE_STAFF, DASHBOARD, FAST_RESPONSE_FORM, NEWSLETTERS, OVERVIEW, ROLE_ASSIGNING, STAFF_START, STAFF_SUCCESS, STAFF_SUCCESS_CREATION, UPDATE_STAFF, USER_PROFILE_START, USER_PROFILE_SUCCESS, USER_ROLE_WITHDRAWN, USER_SEARCH_START, USER_SEARCH_SUCCESS, USER_UPDATE_SUCCESS, USER_WITHDRAWAL } from "../constants/user.constant";
import { UserResponse } from "../response/UserResponse";
import { ASSIGN_RESTRICTION_ON_USER, RESTRICTION_ASSIGNED } from "../constants/user.constant";


export const START_PROFILE = createAction(USER_PROFILE_START, props<{user: string}>())

export const PROFILE_SUCCESS = createAction(USER_PROFILE_SUCCESS, props<{user: UserResponse}>())

export const SERARCH_USER = createAction(USER_SEARCH_START, props<{keyword: string}>())
export const SEARCH_SUCCESS = createAction(USER_SEARCH_SUCCESS, props<{profile: UserResponse}>())

export const SUBSCRIBE = createAction(NEWSLETTERS, props<{ email: string }>())

export const FastForm = createAction(FAST_RESPONSE_FORM, props<{ firstname: string, surname: string, phone: string, email: string, message: string }>())

export const STAFFS = createAction(STAFF_START)
export const RETRIEVED_STAFFS = createAction(STAFF_SUCCESS, props<{user: any}>())

export const STAFF_CREATION = createAction(CREATE_STAFF, props<{ user: { firstname: string, surname: string, phone: string, email: string, department: string }}>())
export const STAFF_CREATION_SUCCESS = createAction(STAFF_SUCCESS_CREATION, props<{user: any}>())

export const UPDATE_USER = createAction(UPDATE_STAFF, props<{ user: { user: string, firstname: string, surname: string, phone: string, email: string, department: string }}>())
export const USER_MODIFICATION_SUCCESS = createAction(USER_UPDATE_SUCCESS, props<{user: any}>())

export const ADMINSITER_USER = createAction(ASSIGN_USER_ROLE, props<{ user: string, role: string }>())
export const USER_ADMINISTRATION = createAction(ROLE_ASSIGNING, props<{ user: any }>())

export const USER_RESTRICTION = createAction(ASSIGN_RESTRICTION_ON_USER, props<{ user: string, status: string }>())
export const ASSIGNED_RESTRICTION = createAction(RESTRICTION_ASSIGNED, props<{ user: any }>())

export const WITHDRAW_USER = createAction(USER_WITHDRAWAL, props<{ user: string }>())
export const USER_WITHDRAWN = createAction(USER_ROLE_WITHDRAWN, props<{ user: any }>())

export const DASH_BOARD = createAction(DASHBOARD)
export const OVER_VIEW = createAction(OVERVIEW, props<{ overview: any }>())

export const ACT_ON_USER = createAction(ACTION_ON_USER, props<{ offer: string }>())