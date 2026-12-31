import { Routes } from '@angular/router';
import { LandingComponent } from './layout/landing/landing.component';
import { HomeComponent } from './modules/anonymous/home/home.component';
import { AboutComponent } from './modules/anonymous/about/about.component';
import { EventsComponent } from './modules/anonymous/events/events.component';
import { TrainingComponent } from './modules/anonymous/training/training.component';
import { JobsComponent } from './modules/anonymous/jobs/jobs.component';
import { CommunityComponent } from './modules/anonymous/community/community.component';
import { BlogComponent } from './modules/anonymous/blog/blog.component';
import { FaqComponent } from './modules/anonymous/faq/faq.component';
import { ContactComponent } from './modules/anonymous/contact/contact.component';
import { LoginComponent } from './modules/auth/login/login.component';
import { RegisterComponent } from './modules/auth/register/register.component';
import { ResetComponent } from './modules/auth/reset/reset.component';
import { ForgotComponent } from './modules/auth/forgot/forgot.component';
import { ResendComponent } from './modules/auth/resend/resend.component';
import { AdminComponent } from './layout/admin/admin.component';
import { DashboardComponent } from './modules/admin/dashboard/dashboard.component';
import { ManagementComponent } from './modules/admin/management/management.component';
import { AdministrationComponent } from './modules/admin/administration/administration.component';
import { VendorsComponent } from './modules/admin/vendors/vendors.component';
import { TechniciansComponent } from './modules/admin/technicians/technicians.component';
import { CmsComponent } from './modules/admin/cms/cms.component';
import { PlansComponent } from './modules/admin/plans/plans.component';
import { SettingsComponent } from './modules/admin/settings/settings.component';
import { PartnersComponent } from './modules/admin/partners/partners.component';
import { PartnerComponent } from './modules/anonymous/partner/partner.component';
import { ProfileComponent } from './modules/admin/profile/profile/profile.component';
import { AuthorizationGuard } from './core/guard/authorization.guard';
import { unauthenticateGuard } from './core/guard/unauthenticate/unauthenticate.guard';
import { NewPasswordComponent } from './modules/auth/new-password/new-password.component';
import { UserComponent } from './layout/user/user.component';
import { RequestComponent } from './modules/admin/request/request.component';
import { NotificationComponent } from './modules/admin/notification/notification.component';
import { InfoComponent } from './modules/user/info/info.component';
import { UploadComponent } from './modules/user/upload/upload.component';
import { StaffComponent } from './modules/admin/administration/user/staff/staff.component';
import { UserDetailComponent } from './modules/admin/user-search/user-detail/user-detail.component';
import { UserSearchComponent } from './modules/admin/user-search/user-search.component';
import { PlanComponent } from './modules/anonymous/plan/plan.component';
import { EventDetailComponent } from './modules/anonymous/events/event-detail/event-detail.component';
import { MarketPlaceComponent } from './modules/anonymous/market-place/market-place.component';
import { CourseDetailComponent } from './modules/anonymous/training/course-detail/course-detail.component';
import { BlogDetailComponent } from './modules/anonymous/blog/blog-detail/blog-detail.component';
import { UserTypeComponent } from './modules/admin/administration/user-type/user-type.component';
import { UnauthorizeComponent } from './modules/anonymous/unauthorize/unauthorize.component';
import { OfferComponent } from './modules/user/offer/offer.component';
import { OverviewComponent } from './modules/user/overview/overview.component';
import { WalletComponent } from './modules/user/wallet/wallet.component';
import { CommunityPostComponent } from './modules/user/community-post/community-post.component';
import { HappeningComponent } from './modules/user/happening/happening.component';
import { ReviewComponent } from './modules/user/review/review.component';
import { PromoComponent } from './modules/user/promo/promo.component';
import { AdvertComponent } from './modules/user/advert/advert.component';
import { SettingComponent } from './modules/user/setting/setting.component';
import { PortfolioComponent } from './modules/user/portfolio/portfolio.component';
import { BusinessDetailComponent } from './modules/user/business-detail/business-detail.component';
import { OffersComponent } from './modules/admin/offers/offers.component'
import { TvetComponent } from './modules/admin/tvet/tvet.component';
import { EmployerComponent } from './modules/admin/employer/employer.component';
import { PromotionComponent } from './modules/admin/promotion/promotion.component'
import { AgentComponent } from './modules/admin/agent/agent.component'
import { FinanceComponent } from './modules/admin/finance/finance.component'
import { AdsComponent } from './modules/admin/ads/ads.component'
import { EngagementsComponent } from './modules/admin/engagements/engagements.component';
import { OfferReviewComponent } from './modules/admin/offer-review/offer-review.component'
import { OfferDetailComponent } from './modules/user/offer/offer-detail/offer-detail.component'


export const routes: Routes = [
   { 
      path: '', 
      component: LandingComponent, 
      children: 
      [
        { path: '', component: HomeComponent  },
        { path: 'home', component: HomeComponent  },
        { path: 'about', component: AboutComponent  },
        { 
          path: 'events', component: EventsComponent,
         //  children: [
         //    { path: 'details', component: EventDetailComponent },
         //  ]  
        },
        { path: 'events-details', component: EventDetailComponent },
        { path: 'training', component: TrainingComponent  },
        { path: 'course-detail', component: CourseDetailComponent  },
        { path: 'jobs', component: JobsComponent  },
        { path: 'community', component: CommunityComponent  },
        { path: 'market-place', component: MarketPlaceComponent  },
        { path: 'blog', component: BlogComponent  },
        { path: 'blog-detail/:page', component: BlogDetailComponent  },
        { path: 'partner', component: PartnerComponent   },
        { path: 'faq', component: FaqComponent  },
        { path: 'contact', component: ContactComponent  },
        { path: 'plan', component: PlanComponent  }
      ]  
   },
   { 
      path: 'unauthorize', 
      component: LandingComponent,
      canActivateChild: [unauthenticateGuard],
      children: [ { path: '',  component: UnauthorizeComponent } ] 
   },
   { 
      path: 'auth', 
      canActivateChild: [unauthenticateGuard],
      component: LandingComponent, 
      children: 
      [
        { path: 'login', component: LoginComponent  },
        { path: 'register', component: RegisterComponent  },
        { path: 'forgot', component: ForgotComponent  },
        { path: 'new-password', component: NewPasswordComponent  },
        { path: 'resend', component: ResendComponent  }
      ]  
   },
   { 
      path: 'admin', 
      component: AdminComponent,
      canActivateChild: [AuthorizationGuard],
      children: 
      [
        { path: '', component: DashboardComponent  },
        { path: 'dashboard', component: DashboardComponent  },
        { path: 'profile/:user', component: ProfileComponent  },
        { path: 'management', component: ManagementComponent  },
        { path: 'administration', component: StaffComponent  },
        { path: 'offers', component: OffersComponent  },
        { path: 'offer/:review', component: OfferReviewComponent  },
        { path: 'engagements', component: EngagementsComponent  },
        { path: 'technicians', component: TechniciansComponent  },
        { path: 'tvet', component: TvetComponent  },
        { path: 'technicians', component: TechniciansComponent  },
        { path: 'employers', component: EmployerComponent  },
        { path: 'partners', component: PartnersComponent  },
        { path: 'advert', component: AdsComponent  },        
        { path: 'promotions', component: PromotionComponent  },
        { path: 'agent', component: AgentComponent  },
        { path: 'finance', component: FinanceComponent  },
        { path: 'cms', component: CmsComponent  },
        { path: 'plans', component: PlansComponent  },
        { path: 'settings', component: SettingsComponent  },
        { path: 'request', component: RequestComponent  },
        { path: 'notifications', component: NotificationComponent  },
        { path: 'user-detail', component: UserDetailComponent  },
        { path: 'user-type', component: UserTypeComponent  },
      ]  
   },
   { 
      path: 'user',
      component: UserComponent, 
      canActivateChild: [AuthorizationGuard],
      children: 
      [
         { path: '', component: InfoComponent  },
         { path: 'dashboard', component: OverviewComponent },
         { path: 'info', component: InfoComponent  },
         { path: 'offers', component: OfferComponent  },
         { path: 'offer/:detail', component: OfferDetailComponent  },
         { path: 'wallet', component: WalletComponent  },
         { path: 'post', component: CommunityPostComponent  },
         { path: 'events', component: HappeningComponent  },
         { path: 'portfolio', component: PortfolioComponent  },
         { path: 'promotion', component: PromoComponent  },
         { path: 'reviews', component: ReviewComponent  },
         { path: 'advert', component: AdvertComponent  },
         { path: 'business-detail', component: BusinessDetailComponent  },
         { path: 'settings', component: SettingComponent  },
      ]  
   }
];
