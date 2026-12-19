(() => {
  'use strict';
  const stage = document.getElementById('fc-prototype');
  if (!stage) return;
  const $ = id => document.getElementById('fc-proto-' + id);
  // Coordinates are percentages of the original 750 × 1624 Figma frames.
  // [left, top, width, height, target, accessible label]
  const nav = [[5,90,33,10,'home','Home'],[41,90,16,10,'profile','Profile'],[58,90,17,10,'cart','Cart']];
  const topBack = [4,3,18,9,'@back','Go back'];
  const search = [6,18,73,9,'filter','Find food'];
  const filter = [79,18,16,9,'filter','Open filters'];
  const screens = {
    home: ['Home.png','Discover a meal','Tap an offer, nearby restaurant or popular menu item to start an order.',[
      search,filter,[7,29,87,18,'menu','View special offer'],[70,48,25,7,'restaurants','View all nearby restaurants'],
      [7,55,43,23,'restaurant','Open first restaurant'],[51,55,43,23,'restaurantScroll','Open second restaurant'],
      [70,78,26,6,'menu','View popular menu'],[6,84,88,6,'menu','Open popular item'],...nav]],
    restaurants: ['Restu.png','Explore restaurants','Choose a restaurant to see its menu, or use the filter to browse.',[
      search,filter,[7,34,43,22,'restaurant','Open restaurant'],[51,34,43,22,'restaurantScroll','Open restaurant details'],[7,60,43,21,'restaurant','Open restaurant'],[51,60,43,21,'restaurantScroll','Open restaurant details'],...nav]],
    filter: ['Filter.png','Find the right food','Explore the filter layout, then tap Search to view the restaurant results.',[
      [6,88,88,9,'restaurants','Search restaurants']]],
    restaurant: ['1.39 Detail product.png','Explore a restaurant','Tap a menu item, or use the handle to explore the scrolled layout.',[
      [26,37,50,6,'restaurantScroll','Scroll restaurant details'],[72,71,24,6,'menu','View all menu items'],
      [7,76,44,23,'menu','Open menu item'],[52,76,43,23,'menu','Open menu item']], 'restaurantScroll','View scrolled details'],
    restaurantScroll: ['1.40 Detail product Scrool Mode.png','Restaurant menu & reviews','Explore the menu and testimonials. Tap a dish to open its detail screen.',[
      [25,7,50,5,'restaurant','Return to top of restaurant details'],[73,42,22,5,'menu','View all menu items'],[6,48,44,21,'menu','Open menu item'],[51,48,43,21,'menu','Open menu item']], 'restaurant','Return to top'],
    menu: ['1.41 Detail menu.png','Review a menu item','Tap Add To Chart to continue to your order, or view the expanded item details.',[
      [27,43,46,6,'menuScroll','Expand item details'],[6,90,88,8,'cart','Add to cart']], 'menuScroll','View expanded details'],
    menuScroll: ['1.42 Detail menu Scrool Mode.png','Ingredients & reviews','Review the expanded item information and testimonials, then add it to your order.',[
      [27,7,46,6,'menu','Return to top of menu item'],[6,90,88,8,'cart','Add to cart']], 'menu','Return to top'],
    cart: ['Order d-1.png','Review your order','Review the sample quantities and costs, then tap Place My Order. The alternate state shows the swipe-to-delete design.',[
      topBack,[6,88,88,10,'payment','Place my order']], 'cartSwipe','Show swipe-to-delete state'],
    cartSwipe: ['Order d.png','Swipe-to-delete state','This exported state shows the delete action revealed. Continue to checkout or return to the original cart.',[
      topBack,[72,34,24,14,'cart','Return to original cart view'],[6,88,88,10,'payment','Place my order']], 'cart','Return to cart'],
    payment: ['Payments.png','Confirm your order','Edit your shipping or payment details, then confirm the sample order.',[
      topBack,[65,18,30,13,'shipping','Edit shipping address'],[65,35,30,11,'paymentEdit','Edit payment method'],[6,88,88,10,'confirmed','Confirm sample order']]],
    shipping: ['1.35 Edit Location.png','Shipping details','Tap Set Location to explore the map, or use the back arrow to return to checkout.',[
      topBack,[12,44,60,10,'location','Set delivery location']]],
    location: ['1.37 Set Location.png','Set delivery location','Tap Set Location to return to the shipping details.',[
      [6,88,88,10,'shipping','Set location']]],
    paymentEdit: ['1.34 Edit Payments.png','Payment methods','Choose a sample payment method to return to the confirmation screen. No payment is processed.',[
      topBack,[5,19,90,10,'payment','Select PayPal'],[5,30,90,10,'payment','Select Visa'],[5,41,90,10,'payment','Select Payoneer']]],
    confirmed: ['Notifi.png','Order confirmed','You reached the end of the ordering journey. Tap Back to browse again, or explore tracking using the journey buttons.',[
      [28,85,44,9,'home','Return home']]],
    orders: ['1.36 Your Orders.png','Your orders','Tap Process on an active order to see tracking, or Check out to review an order.',[
      search,filter,[65,29,30,10,'track','Track first active order'],[65,44,30,10,'track','Track second active order'],[6,88,88,10,'payment','Check out']]],
    track: ['1.38 Track Order.png','Track the delivery','Explore the original live-tracking layout. Calling and messaging are not connected in this demo.',[topBack]],
    profile: ['1.43 Profile.png','Your profile','Tap Buy Again to revisit checkout, or use the bottom navigation to browse or open your cart.',[
      [68,74,27,9,'cart','Buy again'],[5,90,19,10,'home','Home'],[57,90,19,10,'cart','Cart']]],
    splash: ['Onboard-2.png','Welcome to Food Cafe','Tap the Food Cafe logo to begin onboarding.',[[20,37,60,30,'onboard','Begin onboarding']]],
    onboard: ['Onboard.png','Discover Food Cafe','Tap Next to continue.',[[28,85,44,9,'onboardNext','Next']]],
    onboardNext: ['Onboard-1.png','Find your comfort foods','Tap Next to explore account creation.',[[28,85,44,9,'signup','Next']]],
    signup: ['Sign in.png','Create an account','Try the Create Account button, or tap the sign-in link. No personal data is collected.',[[25,85,50,9,'home','Create sample account'],[20,94,60,5,'login','Already have an account']]],
    login: ['Sign up.png','Log in','Tap Login or a social login button to enter the sample home screen. No authentication is performed.',[[6,68,44,9,'home','Demo Facebook login'],[51,68,44,9,'home','Demo Google login'],[28,85,44,9,'home','Demo login']]]
  };
  const groups = [
    ['Discover & browse',['home','restaurants','filter','restaurant','restaurantScroll','menu','menuScroll']],
    ['Order & delivery',['cart','cartSwipe','payment','shipping','location','paymentEdit','confirmed','orders','track']],
    ['Account & onboarding',['profile','splash','onboard','onboardNext','signup','login']]
  ];
  const pickerLabels = {home:'Home',restaurants:'Restaurant listing',filter:'Filters',restaurant:'Restaurant detail',restaurantScroll:'Restaurant detail — scrolled',menu:'Menu detail',menuScroll:'Menu detail — expanded',cart:'Order details',cartSwipe:'Order details — swipe state',payment:'Confirm order',shipping:'Edit shipping',location:'Set location',paymentEdit:'Edit payment',confirmed:'Order confirmed',orders:'Your orders',track:'Track order',profile:'Profile',splash:'Splash screen',onboard:'Onboarding 1',onboardNext:'Onboarding 2',signup:'Sign up',login:'Login'};
  let current = 'home';
  let history = [];
  let journey = 'home';
  const picker = $('picker');
  picker.replaceChildren();
  for (const [label, keys] of groups) {
    const group = document.createElement('optgroup');
    group.label = label;
    keys.forEach(key => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = pickerLabels[key];
      group.append(option);
    });
    picker.append(group);
  }
  const src = key => 'food-cafe-prototype/' + encodeURIComponent(screens[key][0]);
  function updateJourney() {
    stage.querySelectorAll('[data-journey]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.journey === journey)));
  }
  function render() {
    const [file,title,hint,hotspots,alternate,alternateLabel] = screens[current];
    const img = $('image');
    if (img.getAttribute('src') !== src(current)) img.src = src(current);
    img.alt = 'Food Cafe — ' + pickerLabels[current];
    $('title').textContent = title;
    $('hint').textContent = hint;
    picker.value = current;
    $('back').disabled = history.length === 0;
    $('state').hidden = !alternate;
    $('state').textContent = alternateLabel || '';
    const layer = $('hotspots');
    layer.replaceChildren();
    for (const [x,y,w,h,target,label] of hotspots) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fc-proto-hotspot';
      btn.setAttribute('aria-label',label);
      Object.assign(btn.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
      btn.addEventListener('click', () => {
        if (target === '@back') {
          if (history.length) back();
          else go(current === 'track' ? 'orders' : current === 'shipping' || current === 'paymentEdit' ? 'payment' : current === 'payment' ? 'cart' : 'home');
        } else go(target);
      });
      layer.append(btn);
    }
    updateJourney();
  }
  function go(key) {
    if (!screens[key] || key === current) return;
    history.push(current);
    current = key;
    render();
  }
  function back() {
    if (!history.length) return;
    current = history.pop();
    render();
  }
  function restart(key = 'home') {
    history = [];
    current = key;
    journey = key;
    render();
  }
  stage.querySelectorAll('[data-journey]').forEach(btn => btn.addEventListener('click', () => restart(btn.dataset.journey)));
  picker.addEventListener('change', () => {journey = ''; go(picker.value); updateJourney();});
  $('back').addEventListener('click',back);
  $('reset').addEventListener('click',() => restart());
  $('state').addEventListener('click',() => {if (screens[current][4]) go(screens[current][4]);});
  $('show').addEventListener('change', () => stage.classList.toggle('fc-proto-show',$('show').checked));
  // Pointer gestures for the exported expanded / swipe views; normal page scrolling remains available.
  let start = null;
  $('screen').addEventListener('pointerdown', e => {start = {x:e.clientX,y:e.clientY,key:current};});
  $('screen').addEventListener('pointercancel', () => {start = null;});
  $('screen').addEventListener('pointerup', e => {
    if (!start || start.key !== current) {start=null;return;}
    const dx = e.clientX-start.x, dy=e.clientY-start.y;
    start = null;
    if (current === 'cart' && dx < -45 && Math.abs(dx)>Math.abs(dy)) go('cartSwipe');
    else if (current === 'cartSwipe' && dx > 45 && Math.abs(dx)>Math.abs(dy)) go('cart');
    else if (Math.abs(dy)>55 && Math.abs(dy)>Math.abs(dx)) {
      if (dy<0 && ['restaurant','menu'].includes(current)) go(screens[current][4]);
      if (dy>0 && ['restaurantScroll','menuScroll'].includes(current)) go(screens[current][4]);
    }
  });
  render();
})();
