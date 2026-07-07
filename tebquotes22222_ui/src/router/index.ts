import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuth } from '../stores/auth';
import SignIn from '../components/SignIn.vue';
import Settings from '../components/Settings.vue';
import MyDashboard from '../components/MyDashboard.vue';

// Dynamic imports for module components
import Users from '../components/Users.vue';
import UserDetail from '../components/UserDetail.vue';
import Products from '../components/Products.vue';
import ProductDetail from '../components/ProductDetail.vue';
import Categorys from '../components/Categorys.vue';
import CategoryDetail from '../components/CategoryDetail.vue';
import Bids from '../components/Bids.vue';
import BidDetail from '../components/BidDetail.vue';
import Orders from '../components/Orders.vue';
import OrderDetail from '../components/OrderDetail.vue';
import Reviews from '../components/Reviews.vue';
import ReviewDetail from '../components/ReviewDetail.vue';
import Shipments from '../components/Shipments.vue';
import ShipmentDetail from '../components/ShipmentDetail.vue';
import Payments from '../components/Payments.vue';
import PaymentDetail from '../components/PaymentDetail.vue';
import Carts from '../components/Carts.vue';
import CartDetail from '../components/CartDetail.vue';
import CartItems from '../components/CartItems.vue';
import CartItemDetail from '../components/CartItemDetail.vue';
import Comments from '../components/Comments.vue';
import CommentDetail from '../components/CommentDetail.vue';
import Wishlists from '../components/Wishlists.vue';
import WishlistDetail from '../components/WishlistDetail.vue';
import WishlistItems from '../components/WishlistItems.vue';
import WishlistItemDetail from '../components/WishlistItemDetail.vue';
import Discounts from '../components/Discounts.vue';
import DiscountDetail from '../components/DiscountDetail.vue';
import Auctions from '../components/Auctions.vue';
import AuctionDetail from '../components/AuctionDetail.vue';
import Messages from '../components/Messages.vue';
import MessageDetail from '../components/MessageDetail.vue';
import Notifications from '../components/Notifications.vue';
import NotificationDetail from '../components/NotificationDetail.vue';
import Feedbacks from '../components/Feedbacks.vue';
import FeedbackDetail from '../components/FeedbackDetail.vue';
import Subscriptions from '../components/Subscriptions.vue';
import SubscriptionDetail from '../components/SubscriptionDetail.vue';
import Addresss from '../components/Addresss.vue';
import AddressDetail from '../components/AddressDetail.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: MyDashboard
  },
  
  // Dynamic module routes
  {
    path: '/users',
    name: 'Users',
    component: Users
  },
  {
    path: '/user/:id',
    name: 'UserDetail',
    component: UserDetail,
    props: true
  },
  {
    path: '/products',
    name: 'Products',
    component: Products
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  },
  {
    path: '/categorys',
    name: 'Categorys',
    component: Categorys
  },
  {
    path: '/category/:id',
    name: 'CategoryDetail',
    component: CategoryDetail,
    props: true
  },
  {
    path: '/bids',
    name: 'Bids',
    component: Bids
  },
  {
    path: '/bid/:id',
    name: 'BidDetail',
    component: BidDetail,
    props: true
  },
  {
    path: '/orders',
    name: 'Orders',
    component: Orders
  },
  {
    path: '/order/:id',
    name: 'OrderDetail',
    component: OrderDetail,
    props: true
  },
  {
    path: '/reviews',
    name: 'Reviews',
    component: Reviews
  },
  {
    path: '/review/:id',
    name: 'ReviewDetail',
    component: ReviewDetail,
    props: true
  },
  {
    path: '/shipments',
    name: 'Shipments',
    component: Shipments
  },
  {
    path: '/shipment/:id',
    name: 'ShipmentDetail',
    component: ShipmentDetail,
    props: true
  },
  {
    path: '/payments',
    name: 'Payments',
    component: Payments
  },
  {
    path: '/payment/:id',
    name: 'PaymentDetail',
    component: PaymentDetail,
    props: true
  },
  {
    path: '/carts',
    name: 'Carts',
    component: Carts
  },
  {
    path: '/cart/:id',
    name: 'CartDetail',
    component: CartDetail,
    props: true
  },
  {
    path: '/cartItems',
    name: 'CartItems',
    component: CartItems
  },
  {
    path: '/cartItem/:id',
    name: 'CartItemDetail',
    component: CartItemDetail,
    props: true
  },
  {
    path: '/comments',
    name: 'Comments',
    component: Comments
  },
  {
    path: '/comment/:id',
    name: 'CommentDetail',
    component: CommentDetail,
    props: true
  },
  {
    path: '/wishlists',
    name: 'Wishlists',
    component: Wishlists
  },
  {
    path: '/wishlist/:id',
    name: 'WishlistDetail',
    component: WishlistDetail,
    props: true
  },
  {
    path: '/wishlistItems',
    name: 'WishlistItems',
    component: WishlistItems
  },
  {
    path: '/wishlistItem/:id',
    name: 'WishlistItemDetail',
    component: WishlistItemDetail,
    props: true
  },
  {
    path: '/discounts',
    name: 'Discounts',
    component: Discounts
  },
  {
    path: '/discount/:id',
    name: 'DiscountDetail',
    component: DiscountDetail,
    props: true
  },
  {
    path: '/auctions',
    name: 'Auctions',
    component: Auctions
  },
  {
    path: '/auction/:id',
    name: 'AuctionDetail',
    component: AuctionDetail,
    props: true
  },
  {
    path: '/messages',
    name: 'Messages',
    component: Messages
  },
  {
    path: '/message/:id',
    name: 'MessageDetail',
    component: MessageDetail,
    props: true
  },
  {
    path: '/notifications',
    name: 'Notifications',
    component: Notifications
  },
  {
    path: '/notification/:id',
    name: 'NotificationDetail',
    component: NotificationDetail,
    props: true
  },
  {
    path: '/feedbacks',
    name: 'Feedbacks',
    component: Feedbacks
  },
  {
    path: '/feedback/:id',
    name: 'FeedbackDetail',
    component: FeedbackDetail,
    props: true
  },
  {
    path: '/subscriptions',
    name: 'Subscriptions',
    component: Subscriptions
  },
  {
    path: '/subscription/:id',
    name: 'SubscriptionDetail',
    component: SubscriptionDetail,
    props: true
  },
  {
    path: '/addresss',
    name: 'Addresss',
    component: Addresss
  },
  {
    path: '/address/:id',
    name: 'AddressDetail',
    component: AddressDetail,
    props: true
  },

  // Core application routes
  {
    path: '/signin',
    name: 'SignIn',
    component: SignIn
  },
//  {
//    path: '/users',
//    name: 'Users',
//    component: Users,
//    meta: { requiresAuth: true }
//  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 };
  }
});

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const auth = useAuth();
  
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'SignIn', query: { redirect: to.fullPath } });
  } else if (to.name === 'SignIn' && auth.isAuthenticated) {
    next({ name: 'Dashboard' });
  } else {
    next();
  }
});

export default router;
