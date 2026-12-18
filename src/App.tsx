import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from '@/shared/hooks/useToast';
import { StorefrontLayout } from '@/shared/layouts/StorefrontLayout';
import { AdminLayout } from '@/shared/layouts/AdminLayout';

// === STB Industry Demo Showroom ===
import { ShowroomPage } from '@/showroom/ShowroomPage';
import { GlobalNotFoundPage } from '@/showroom/NotFoundPage';

// === AutoParts Pro — Storefront ===
import { HomePage } from '@/demos/auto-parts/pages/storefront/HomePage';
import { CataloguePage } from '@/demos/auto-parts/pages/storefront/CataloguePage';
import { ProductPage } from '@/demos/auto-parts/pages/storefront/ProductPage';
import { CartPage } from '@/demos/auto-parts/pages/storefront/CartPage';
import { CheckoutPage } from '@/demos/auto-parts/pages/storefront/CheckoutPage';
import { OrderTrackPage } from '@/demos/auto-parts/pages/storefront/OrderTrackPage';
import { AboutPage } from '@/demos/auto-parts/pages/storefront/AboutPage';
import { ContactPage } from '@/demos/auto-parts/pages/storefront/ContactPage';
import { WishlistPage } from '@/demos/auto-parts/pages/storefront/WishlistPage';
import { AccountPage } from '@/demos/auto-parts/pages/storefront/AccountPage';

// === AutoParts Pro — Admin ===
import { DashboardPage } from '@/demos/auto-parts/pages/admin/DashboardPage';
import { ProductsAdminPage } from '@/demos/auto-parts/pages/admin/ProductsAdminPage';
import { OrdersAdminPage } from '@/demos/auto-parts/pages/admin/OrdersAdminPage';
import { CustomersAdminPage } from '@/demos/auto-parts/pages/admin/CustomersAdminPage';
import { EnquiriesAdminPage } from '@/demos/auto-parts/pages/admin/EnquiriesAdminPage';
import { ReportsPage } from '@/demos/auto-parts/pages/admin/ReportsPage';
import { SettingsPage } from '@/demos/auto-parts/pages/admin/SettingsPage';

// === AutoParts Pro — 404 ===
import { NotFoundPage as ApNotFoundPage } from '@/demos/auto-parts/pages/NotFoundPage';

// === MotorDealer — Layouts ===
import { StorefrontLayout as MdStorefrontLayout } from '@/demos/motor-dealer/layouts/StorefrontLayout';
import { AdminLayout as MdAdminLayout } from '@/demos/motor-dealer/layouts/AdminLayout';

// === MotorDealer — Storefront ===
import {
  HomePage as MdHomePage,
  InventoryPage as MdInventoryPage,
  VehicleDetailPage as MdVehicleDetailPage,
  ComparePage as MdComparePage,
  TestDrivePage as MdTestDrivePage,
  ContactPage as MdContactPage,
} from '@/demos/motor-dealer/pages/storefront';

// === MotorDealer — Admin ===
import {
  DashboardPage as MdDashboardPage,
  InventoryAdminPage as MdInventoryAdminPage,
  BookingsAdminPage as MdBookingsAdminPage,
  EnquiriesAdminPage as MdEnquiriesAdminPage,
  CustomersAdminPage as MdCustomersAdminPage,
  ReportsPage as MdReportsPage,
} from '@/demos/motor-dealer/pages/admin';

// === MotorDealer — 404 ===
import { MdNotFoundPage } from '@/demos/motor-dealer/pages/NotFoundPage';

// === IndustryConnect — Layouts ===
import { MfgStorefrontLayout } from '@/demos/manufacturing/layouts/MfgStorefrontLayout';
import { MfgAdminLayout } from '@/demos/manufacturing/layouts/MfgAdminLayout';

// === IndustryConnect — Storefront ===
import {
  HomePage as MfgHomePage,
  AboutPage as MfgAboutPage,
  CataloguePage as MfgCataloguePage,
  ProductDetailPage as MfgProductDetailPage,
  CapabilitiesPage as MfgCapabilitiesPage,
  IndustriesPage as MfgIndustriesPage,
  RfqPage as MfgRfqPage,
  ContactPage as MfgContactPage,
} from '@/demos/manufacturing/pages/storefront';

// === IndustryConnect — Admin ===
import {
  MfgDashboardPage,
  ProductsAdminPage as MfgProductsAdminPage,
  RfqAdminPage,
  CustomersAdminPage as MfgCustomersAdminPage,
  MfgReportsPage,
  MfgSettingsPage,
} from '@/demos/manufacturing/pages/admin';

// === IndustryConnect — 404 ===
import { MfgNotFoundPage } from '@/demos/manufacturing/pages/NotFoundPage';

// === TradeLink B2B — Layouts ===
import { StorefrontLayout as WsStorefrontLayout } from '@/demos/wholesale/layouts/StorefrontLayout';
import { AdminLayout as WsAdminLayout } from '@/demos/wholesale/layouts/AdminLayout';

// === TradeLink B2B — Storefront ===
import {
  HomePage as WsHomePage,
  CataloguePage as WsCataloguePage,
  ProductDetailPage as WsProductDetailPage,
  CartPage as WsCartPage,
  AccountPage as WsAccountPage,
  ContactPage as WsContactPage,
} from '@/demos/wholesale/pages/storefront';

// === TradeLink B2B — Admin ===
import {
  DashboardPage as WsDashboardPage,
  ProductsAdminPage as WsProductsAdminPage,
  OrdersAdminPage as WsOrdersAdminPage,
  EnquiriesAdminPage as WsEnquiriesAdminPage,
  AccountsAdminPage as WsAccountsAdminPage,
} from '@/demos/wholesale/pages/admin';

// === TradeLink B2B — 404 ===
import { WsNotFoundPage } from '@/demos/wholesale/pages/NotFoundPage';

// === RetailSphere — Layouts ===
import { StorefrontLayout as RsStorefrontLayout } from '@/demos/retail/layouts/StorefrontLayout';
import { AdminLayout as RsAdminLayout } from '@/demos/retail/layouts/AdminLayout';

// === RetailSphere — Storefront ===
import {
  HomePage as RsHomePage,
  ShopPage as RsShopPage,
  ProductDetailPage as RsProductDetailPage,
  CartPage as RsCartPage,
  WishlistPage as RsWishlistPage,
  AccountPage as RsAccountPage,
} from '@/demos/retail/pages/storefront';

// === RetailSphere — Admin ===
import {
  DashboardPage as RsDashboardPage,
  ProductsAdminPage as RsProductsAdminPage,
  OrdersAdminPage as RsOrdersAdminPage,
} from '@/demos/retail/pages/admin';

// === RetailSphere — 404 ===
import { RsNotFoundPage } from '@/demos/retail/pages/NotFoundPage';

// === ClinicFlow — Layouts ===
import { StorefrontLayout as CfStorefrontLayout } from '@/demos/clinic/layouts/StorefrontLayout';
import { AdminLayout as CfAdminLayout } from '@/demos/clinic/layouts/AdminLayout';

// === ClinicFlow — Storefront ===
import {
  HomePage as CfHomePage,
  DepartmentsPage as CfDepartmentsPage,
  DoctorsPage as CfDoctorsPage,
  DoctorDetailPage as CfDoctorDetailPage,
  AppointmentsPage as CfAppointmentsPage,
  ContactPage as CfContactPage,
} from '@/demos/clinic/pages/storefront';

// === ClinicFlow — Admin ===
import {
  DashboardPage as CfDashboardPage,
  AppointmentsAdminPage as CfAppointmentsAdminPage,
  DoctorsAdminPage as CfDoctorsAdminPage,
  EnquiriesAdminPage as CfEnquiriesAdminPage,
} from '@/demos/clinic/pages/admin';

// === ClinicFlow — 404 ===
import { CfNotFoundPage } from '@/demos/clinic/pages/NotFoundPage';

// === LabConnect — Layouts ===
import { StorefrontLayout as LcStorefrontLayout } from '@/demos/lab/layouts/StorefrontLayout';
import { AdminLayout as LcAdminLayout } from '@/demos/lab/layouts/AdminLayout';

// === LabConnect — Storefront ===
import {
  HomePage as LcHomePage,
  TestsPage as LcTestsPage,
  TestDetailPage as LcTestDetailPage,
  LocationsPage as LcLocationsPage,
  ResultsPage as LcResultsPage,
  ContactPage as LcContactPage,
} from '@/demos/lab/pages/storefront';

// === LabConnect — Admin ===
import {
  DashboardPage as LcDashboardPage,
  BookingsAdminPage as LcBookingsAdminPage,
  TestsAdminPage as LcTestsAdminPage,
  EnquiriesAdminPage as LcEnquiriesAdminPage,
} from '@/demos/lab/pages/admin';

// === LabConnect — 404 ===
import { LcNotFoundPage } from '@/demos/lab/pages/NotFoundPage';

// === EduManage — Layouts ===
import { StorefrontLayout as EmStorefrontLayout } from '@/demos/education/layouts/StorefrontLayout';
import { AdminLayout as EmAdminLayout } from '@/demos/education/layouts/AdminLayout';

// === EduManage — Storefront ===
import {
  HomePage as EmHomePage,
  CoursesPage as EmCoursesPage,
  CourseDetailPage as EmCourseDetailPage,
  DashboardPage as EmStudentDashboardPage,
  ContactPage as EmContactPage,
} from '@/demos/education/pages/storefront';

// === EduManage — Admin ===
import {
  DashboardPage as EmDashboardPage,
  CoursesAdminPage as EmCoursesAdminPage,
  EnrollmentsAdminPage as EmEnrollmentsAdminPage,
  SubmissionsAdminPage as EmSubmissionsAdminPage,
  EnquiriesAdminPage as EmEnquiriesAdminPage,
} from '@/demos/education/pages/admin';

// === EduManage — 404 ===
import { EmNotFoundPage } from '@/demos/education/pages/NotFoundPage';

// === SkillBridge — Layouts ===
import { StorefrontLayout as SbStorefrontLayout } from '@/demos/training/layouts/StorefrontLayout';
import { AdminLayout as SbAdminLayout } from '@/demos/training/layouts/AdminLayout';

// === SkillBridge — Storefront ===
import {
  HomePage as SbHomePage,
  ClassesPage as SbClassesPage,
  ClassDetailPage as SbClassDetailPage,
  MyClassesPage as SbMyClassesPage,
  ContactPage as SbContactPage,
} from '@/demos/training/pages/storefront';

// === SkillBridge — Admin ===
import {
  DashboardPage as SbDashboardPage,
  ClassesAdminPage as SbClassesAdminPage,
  EnrollmentsAdminPage as SbEnrollmentsAdminPage,
  EnquiriesAdminPage as SbEnquiriesAdminPage,
} from '@/demos/training/pages/admin';

// === SkillBridge — 404 ===
import { SbNotFoundPage } from '@/demos/training/pages/NotFoundPage';

// === PropertyHub — Layouts ===
import { StorefrontLayout as PhStorefrontLayout } from '@/demos/real-estate/layouts/StorefrontLayout';
import { AdminLayout as PhAdminLayout } from '@/demos/real-estate/layouts/AdminLayout';

// === PropertyHub — Storefront ===
import {
  HomePage as PhHomePage,
  ListingsPage as PhListingsPage,
  PropertyDetailPage as PhPropertyDetailPage,
  FavoritesPage as PhFavoritesPage,
  ContactPage as PhContactPage,
} from '@/demos/real-estate/pages/storefront';

// === PropertyHub — Admin ===
import {
  DashboardPage as PhDashboardPage,
  PropertiesAdminPage as PhPropertiesAdminPage,
  InquiriesAdminPage as PhInquiriesAdminPage,
  AgentsAdminPage as PhAgentsAdminPage,
} from '@/demos/real-estate/pages/admin';

// === PropertyHub — 404 ===
import { PhNotFoundPage } from '@/demos/real-estate/pages/NotFoundPage';

// === BuildCraft — Layouts ===
import { StorefrontLayout as BcStorefrontLayout } from '@/demos/construction/layouts/StorefrontLayout';
import { AdminLayout as BcAdminLayout } from '@/demos/construction/layouts/AdminLayout';

// === BuildCraft — Storefront ===
import {
  HomePage as BcHomePage,
  ProjectsPage as BcProjectsPage,
  ProjectDetailPage as BcProjectDetailPage,
  TeamPage as BcTeamPage,
  ContactPage as BcContactPage,
} from '@/demos/construction/pages/storefront';

// === BuildCraft — Admin ===
import {
  DashboardPage as BcDashboardPage,
  ProjectsAdminPage as BcProjectsAdminPage,
  QuotesAdminPage as BcQuotesAdminPage,
  TeamAdminPage as BcTeamAdminPage,
} from '@/demos/construction/pages/admin';

// === BuildCraft — 404 ===
import { BcNotFoundPage } from '@/demos/construction/pages/NotFoundPage';

// === FoodOrder — Layouts ===
import { StorefrontLayout as FoStorefrontLayout } from '@/demos/food/layouts/StorefrontLayout';
import { AdminLayout as FoAdminLayout } from '@/demos/food/layouts/AdminLayout';

// === FoodOrder — Storefront ===
import {
  HomePage as FoHomePage,
  RestaurantsPage as FoRestaurantsPage,
  RestaurantDetailPage as FoRestaurantDetailPage,
  CartPage as FoCartPage,
  TrackOrderPage as FoTrackOrderPage,
  ContactPage as FoContactPage,
} from '@/demos/food/pages/storefront';

// === FoodOrder — Admin ===
import {
  DashboardPage as FoDashboardPage,
  OrdersAdminPage as FoOrdersAdminPage,
  MenuAdminPage as FoMenuAdminPage,
  RestaurantsAdminPage as FoRestaurantsAdminPage,
} from '@/demos/food/pages/admin';

// === FoodOrder — 404 ===
import { FoNotFoundPage } from '@/demos/food/pages/NotFoundPage';

// === StayBook — Layouts ===
import { StorefrontLayout as StyStorefrontLayout } from '@/demos/hospitality/layouts/StorefrontLayout';
import { AdminLayout as StyAdminLayout } from '@/demos/hospitality/layouts/AdminLayout';

// === StayBook — Storefront ===
import {
  HomePage as StyHomePage,
  HotelsPage as StyHotelsPage,
  HotelDetailPage as StyHotelDetailPage,
  BookingFormPage as StyBookingFormPage,
  MyBookingPage as StyMyBookingPage,
  ContactPage as StyContactPage,
} from '@/demos/hospitality/pages/storefront';

// === StayBook — Admin ===
import {
  DashboardPage as StyDashboardPage,
  BookingsAdminPage as StyBookingsAdminPage,
  HotelsAdminPage as StyHotelsAdminPage,
  EnquiriesAdminPage as StyEnquiriesAdminPage,
} from '@/demos/hospitality/pages/admin';

// === StayBook — 404 ===
import { StyNotFoundPage } from '@/demos/hospitality/pages/NotFoundPage';

// === ProConnect — Layouts ===
import { StorefrontLayout as PcStorefrontLayout } from '@/demos/professional/layouts/StorefrontLayout';
import { AdminLayout as PcAdminLayout } from '@/demos/professional/layouts/AdminLayout';

// === ProConnect — Storefront ===
import {
  HomePage as PcHomePage,
  ServicesPage as PcServicesPage,
  ServiceDetailPage as PcServiceDetailPage,
  CaseStudiesPage as PcCaseStudiesPage,
  ExpertsPage as PcExpertsPage,
  ContactPage as PcContactPage,
} from '@/demos/professional/pages/storefront';

// === ProConnect — Admin ===
import {
  DashboardPage as PcDashboardPage,
  LeadsAdminPage as PcLeadsAdminPage,
  ServicesAdminPage as PcServicesAdminPage,
  CaseStudiesAdminPage as PcCaseStudiesAdminPage,
} from '@/demos/professional/pages/admin';

// === ProConnect — 404 ===
import { PcNotFoundPage } from '@/demos/professional/pages/NotFoundPage';

// === ServiceTrack — Layouts ===
import { StorefrontLayout as StStorefrontLayout } from '@/demos/operations/layouts/StorefrontLayout';
import { AdminLayout as StAdminLayout } from '@/demos/operations/layouts/AdminLayout';

// === ServiceTrack — Storefront ===
import {
  HomePage as StHomePage,
  PlatformPage as StPlatformPage,
  SubmitTicketPage as StSubmitTicketPage,
  TrackTicketPage as StTrackTicketPage,
  StatusPage as StStatusPage,
} from '@/demos/operations/pages/storefront';

// === ServiceTrack — Admin ===
import {
  DashboardPage as StDashboardPage,
  TicketsAdminPage as StTicketsAdminPage,
  IncidentsAdminPage as StIncidentsAdminPage,
  AgentsAdminPage as StAgentsAdminPage,
} from '@/demos/operations/pages/admin';

// === ServiceTrack — 404 ===
import { StNotFoundPage } from '@/demos/operations/pages/NotFoundPage';

// === TravelMate — Layouts ===
import { StorefrontLayout as TmStorefrontLayout } from '@/demos/travel/layouts/StorefrontLayout';
import { AdminLayout as TmAdminLayout } from '@/demos/travel/layouts/AdminLayout';

// === TravelMate — Storefront ===
import {
  HomePage as TmHomePage,
  TripsPage as TmTripsPage,
  TripDetailPage as TmTripDetailPage,
  BookingFormPage as TmBookingFormPage,
  MyBookingPage as TmMyBookingPage,
  ContactPage as TmContactPage,
} from '@/demos/travel/pages/storefront';

// === TravelMate — Admin ===
import {
  DashboardPage as TmDashboardPage,
  BookingsAdminPage as TmBookingsAdminPage,
  TripsAdminPage as TmTripsAdminPage,
} from '@/demos/travel/pages/admin';

// === TravelMate — 404 ===
import { TmNotFoundPage } from '@/demos/travel/pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          {/* ========== AutoParts Pro ========== */}

          {/* Storefront */}
          <Route path="/auto-parts" element={<StorefrontLayout />}>
            <Route index element={<HomePage />} />
            <Route path="catalogue" element={<CataloguePage />} />
            <Route path="product/:slug" element={<ProductPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="track" element={<OrderTrackPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="account" element={<AccountPage />} />
          </Route>

          {/* Admin */}
          <Route path="/auto-parts/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="products" element={<ProductsAdminPage />} />
            <Route path="orders" element={<OrdersAdminPage />} />
            <Route path="customers" element={<CustomersAdminPage />} />
            <Route path="enquiries" element={<EnquiriesAdminPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* ========== MotorDealer ========== */}

          {/* Storefront */}
          <Route path="/motor-dealer" element={<MdStorefrontLayout />}>
            <Route index element={<MdHomePage />} />
            <Route path="inventory" element={<MdInventoryPage />} />
            <Route path="vehicle/:slug" element={<MdVehicleDetailPage />} />
            <Route path="compare" element={<MdComparePage />} />
            <Route path="test-drive" element={<MdTestDrivePage />} />
            <Route path="contact" element={<MdContactPage />} />
          </Route>

          {/* Admin */}
          <Route path="/motor-dealer/admin" element={<MdAdminLayout />}>
            <Route index element={<MdDashboardPage />} />
            <Route path="inventory" element={<MdInventoryAdminPage />} />
            <Route path="bookings" element={<MdBookingsAdminPage />} />
            <Route path="enquiries" element={<MdEnquiriesAdminPage />} />
            <Route path="customers" element={<MdCustomersAdminPage />} />
            <Route path="reports" element={<MdReportsPage />} />
          </Route>

          {/* MotorDealer 404 */}
          <Route path="/motor-dealer/*" element={<MdNotFoundPage />} />

          {/* ========== IndustryConnect ========== */}

          {/* Storefront */}
          <Route path="/manufacturing" element={<MfgStorefrontLayout />}>
            <Route index element={<MfgHomePage />} />
            <Route path="about" element={<MfgAboutPage />} />
            <Route path="products" element={<MfgCataloguePage />} />
            <Route path="products/:slug" element={<MfgProductDetailPage />} />
            <Route path="capabilities" element={<MfgCapabilitiesPage />} />
            <Route path="industries" element={<MfgIndustriesPage />} />
            <Route path="rfq" element={<MfgRfqPage />} />
            <Route path="contact" element={<MfgContactPage />} />
          </Route>

          {/* Admin */}
          <Route path="/manufacturing/admin" element={<MfgAdminLayout />}>
            <Route index element={<MfgDashboardPage />} />
            <Route path="products" element={<MfgProductsAdminPage />} />
            <Route path="rfqs" element={<RfqAdminPage />} />
            <Route path="customers" element={<MfgCustomersAdminPage />} />
            <Route path="reports" element={<MfgReportsPage />} />
            <Route path="settings" element={<MfgSettingsPage />} />
          </Route>

          {/* IndustryConnect 404 */}
          <Route path="/manufacturing/*" element={<MfgNotFoundPage />} />

          {/* ========== TradeLink B2B ========== */}
          <Route path="/wholesale" element={<WsStorefrontLayout />}>
            <Route index element={<WsHomePage />} />
            <Route path="catalogue" element={<WsCataloguePage />} />
            <Route path="product/:sku" element={<WsProductDetailPage />} />
            <Route path="cart" element={<WsCartPage />} />
            <Route path="account" element={<WsAccountPage />} />
            <Route path="contact" element={<WsContactPage />} />
          </Route>
          <Route path="/wholesale/admin" element={<WsAdminLayout />}>
            <Route index element={<WsDashboardPage />} />
            <Route path="products" element={<WsProductsAdminPage />} />
            <Route path="orders" element={<WsOrdersAdminPage />} />
            <Route path="enquiries" element={<WsEnquiriesAdminPage />} />
            <Route path="accounts" element={<WsAccountsAdminPage />} />
          </Route>
          <Route path="/wholesale/*" element={<WsNotFoundPage />} />

          {/* ========== RetailSphere ========== */}
          <Route path="/retail" element={<RsStorefrontLayout />}>
            <Route index element={<RsHomePage />} />
            <Route path="shop" element={<RsShopPage />} />
            <Route path="product/:slug" element={<RsProductDetailPage />} />
            <Route path="cart" element={<RsCartPage />} />
            <Route path="wishlist" element={<RsWishlistPage />} />
            <Route path="account" element={<RsAccountPage />} />
          </Route>
          <Route path="/retail/admin" element={<RsAdminLayout />}>
            <Route index element={<RsDashboardPage />} />
            <Route path="products" element={<RsProductsAdminPage />} />
            <Route path="orders" element={<RsOrdersAdminPage />} />
          </Route>
          <Route path="/retail/*" element={<RsNotFoundPage />} />

          {/* ========== ClinicFlow ========== */}
          <Route path="/clinic" element={<CfStorefrontLayout />}>
            <Route index element={<CfHomePage />} />
            <Route path="departments" element={<CfDepartmentsPage />} />
            <Route path="doctors" element={<CfDoctorsPage />} />
            <Route path="doctor/:slug" element={<CfDoctorDetailPage />} />
            <Route path="appointments" element={<CfAppointmentsPage />} />
            <Route path="contact" element={<CfContactPage />} />
          </Route>
          <Route path="/clinic/admin" element={<CfAdminLayout />}>
            <Route index element={<CfDashboardPage />} />
            <Route path="appointments" element={<CfAppointmentsAdminPage />} />
            <Route path="doctors" element={<CfDoctorsAdminPage />} />
            <Route path="enquiries" element={<CfEnquiriesAdminPage />} />
          </Route>
          <Route path="/clinic/*" element={<CfNotFoundPage />} />

          {/* ========== LabConnect ========== */}
          <Route path="/lab" element={<LcStorefrontLayout />}>
            <Route index element={<LcHomePage />} />
            <Route path="tests" element={<LcTestsPage />} />
            <Route path="test/:slug" element={<LcTestDetailPage />} />
            <Route path="locations" element={<LcLocationsPage />} />
            <Route path="results" element={<LcResultsPage />} />
            <Route path="contact" element={<LcContactPage />} />
          </Route>
          <Route path="/lab/admin" element={<LcAdminLayout />}>
            <Route index element={<LcDashboardPage />} />
            <Route path="bookings" element={<LcBookingsAdminPage />} />
            <Route path="tests" element={<LcTestsAdminPage />} />
            <Route path="enquiries" element={<LcEnquiriesAdminPage />} />
          </Route>
          <Route path="/lab/*" element={<LcNotFoundPage />} />

          {/* ========== EduManage ========== */}
          <Route path="/education" element={<EmStorefrontLayout />}>
            <Route index element={<EmHomePage />} />
            <Route path="courses" element={<EmCoursesPage />} />
            <Route path="course/:slug" element={<EmCourseDetailPage />} />
            <Route path="dashboard" element={<EmStudentDashboardPage />} />
            <Route path="contact" element={<EmContactPage />} />
          </Route>
          <Route path="/education/admin" element={<EmAdminLayout />}>
            <Route index element={<EmDashboardPage />} />
            <Route path="courses" element={<EmCoursesAdminPage />} />
            <Route path="enrollments" element={<EmEnrollmentsAdminPage />} />
            <Route path="submissions" element={<EmSubmissionsAdminPage />} />
            <Route path="enquiries" element={<EmEnquiriesAdminPage />} />
          </Route>
          <Route path="/education/*" element={<EmNotFoundPage />} />

          {/* ========== SkillBridge ========== */}
          <Route path="/training" element={<SbStorefrontLayout />}>
            <Route index element={<SbHomePage />} />
            <Route path="classes" element={<SbClassesPage />} />
            <Route path="class/:slug" element={<SbClassDetailPage />} />
            <Route path="my-classes" element={<SbMyClassesPage />} />
            <Route path="contact" element={<SbContactPage />} />
          </Route>
          <Route path="/training/admin" element={<SbAdminLayout />}>
            <Route index element={<SbDashboardPage />} />
            <Route path="classes" element={<SbClassesAdminPage />} />
            <Route path="enrollments" element={<SbEnrollmentsAdminPage />} />
            <Route path="enquiries" element={<SbEnquiriesAdminPage />} />
          </Route>
          <Route path="/training/*" element={<SbNotFoundPage />} />

          {/* ========== PropertyHub ========== */}
          <Route path="/real-estate" element={<PhStorefrontLayout />}>
            <Route index element={<PhHomePage />} />
            <Route path="listings" element={<PhListingsPage />} />
            <Route path="property/:slug" element={<PhPropertyDetailPage />} />
            <Route path="favorites" element={<PhFavoritesPage />} />
            <Route path="contact" element={<PhContactPage />} />
          </Route>
          <Route path="/real-estate/admin" element={<PhAdminLayout />}>
            <Route index element={<PhDashboardPage />} />
            <Route path="properties" element={<PhPropertiesAdminPage />} />
            <Route path="inquiries" element={<PhInquiriesAdminPage />} />
            <Route path="agents" element={<PhAgentsAdminPage />} />
          </Route>
          <Route path="/real-estate/*" element={<PhNotFoundPage />} />

          {/* ========== BuildCraft ========== */}
          <Route path="/construction" element={<BcStorefrontLayout />}>
            <Route index element={<BcHomePage />} />
            <Route path="projects" element={<BcProjectsPage />} />
            <Route path="project/:slug" element={<BcProjectDetailPage />} />
            <Route path="team" element={<BcTeamPage />} />
            <Route path="contact" element={<BcContactPage />} />
          </Route>
          <Route path="/construction/admin" element={<BcAdminLayout />}>
            <Route index element={<BcDashboardPage />} />
            <Route path="projects" element={<BcProjectsAdminPage />} />
            <Route path="quotes" element={<BcQuotesAdminPage />} />
            <Route path="team" element={<BcTeamAdminPage />} />
          </Route>
          <Route path="/construction/*" element={<BcNotFoundPage />} />

          {/* ========== FoodOrder ========== */}
          <Route path="/food" element={<FoStorefrontLayout />}>
            <Route index element={<FoHomePage />} />
            <Route path="restaurants" element={<FoRestaurantsPage />} />
            <Route path="restaurant/:slug" element={<FoRestaurantDetailPage />} />
            <Route path="cart" element={<FoCartPage />} />
            <Route path="track" element={<FoTrackOrderPage />} />
            <Route path="contact" element={<FoContactPage />} />
          </Route>
          <Route path="/food/admin" element={<FoAdminLayout />}>
            <Route index element={<FoDashboardPage />} />
            <Route path="orders" element={<FoOrdersAdminPage />} />
            <Route path="menu" element={<FoMenuAdminPage />} />
            <Route path="restaurants" element={<FoRestaurantsAdminPage />} />
          </Route>
          <Route path="/food/*" element={<FoNotFoundPage />} />

          {/* ========== StayBook ========== */}
          <Route path="/hospitality" element={<StyStorefrontLayout />}>
            <Route index element={<StyHomePage />} />
            <Route path="hotels" element={<StyHotelsPage />} />
            <Route path="hotel/:slug" element={<StyHotelDetailPage />} />
            <Route path="book/:slug/:roomId" element={<StyBookingFormPage />} />
            <Route path="booking" element={<StyMyBookingPage />} />
            <Route path="contact" element={<StyContactPage />} />
          </Route>
          <Route path="/hospitality/admin" element={<StyAdminLayout />}>
            <Route index element={<StyDashboardPage />} />
            <Route path="bookings" element={<StyBookingsAdminPage />} />
            <Route path="hotels" element={<StyHotelsAdminPage />} />
            <Route path="enquiries" element={<StyEnquiriesAdminPage />} />
          </Route>
          <Route path="/hospitality/*" element={<StyNotFoundPage />} />

          {/* ========== ProConnect ========== */}
          <Route path="/professional" element={<PcStorefrontLayout />}>
            <Route index element={<PcHomePage />} />
            <Route path="services" element={<PcServicesPage />} />
            <Route path="service/:slug" element={<PcServiceDetailPage />} />
            <Route path="case-studies" element={<PcCaseStudiesPage />} />
            <Route path="experts" element={<PcExpertsPage />} />
            <Route path="contact" element={<PcContactPage />} />
          </Route>
          <Route path="/professional/admin" element={<PcAdminLayout />}>
            <Route index element={<PcDashboardPage />} />
            <Route path="leads" element={<PcLeadsAdminPage />} />
            <Route path="services" element={<PcServicesAdminPage />} />
            <Route path="case-studies" element={<PcCaseStudiesAdminPage />} />
          </Route>
          <Route path="/professional/*" element={<PcNotFoundPage />} />

          {/* ========== ServiceTrack ========== */}
          <Route path="/operations" element={<StStorefrontLayout />}>
            <Route index element={<StHomePage />} />
            <Route path="platform" element={<StPlatformPage />} />
            <Route path="submit-ticket" element={<StSubmitTicketPage />} />
            <Route path="track" element={<StTrackTicketPage />} />
            <Route path="status" element={<StStatusPage />} />
          </Route>
          <Route path="/operations/admin" element={<StAdminLayout />}>
            <Route index element={<StDashboardPage />} />
            <Route path="tickets" element={<StTicketsAdminPage />} />
            <Route path="incidents" element={<StIncidentsAdminPage />} />
            <Route path="agents" element={<StAgentsAdminPage />} />
          </Route>
          <Route path="/operations/*" element={<StNotFoundPage />} />

          {/* ========== TravelMate ========== */}
          <Route path="/travel" element={<TmStorefrontLayout />}>
            <Route index element={<TmHomePage />} />
            <Route path="trips" element={<TmTripsPage />} />
            <Route path="trip/:slug" element={<TmTripDetailPage />} />
            <Route path="book/:slug" element={<TmBookingFormPage />} />
            <Route path="booking" element={<TmMyBookingPage />} />
            <Route path="contact" element={<TmContactPage />} />
          </Route>
          <Route path="/travel/admin" element={<TmAdminLayout />}>
            <Route index element={<TmDashboardPage />} />
            <Route path="bookings" element={<TmBookingsAdminPage />} />
            <Route path="trips" element={<TmTripsAdminPage />} />
          </Route>
          <Route path="/travel/*" element={<TmNotFoundPage />} />

          {/* AutoParts Pro 404 */}
          <Route path="/auto-parts/*" element={<ApNotFoundPage />} />

          {/* STB Industry Demo Showroom */}
          <Route path="/" element={<ShowroomPage />} />

          {/* Global 404 — return to showroom */}
          <Route path="*" element={<GlobalNotFoundPage />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}
