import dummyImg from '../assets/images/maps-project-preview.jpg';
import ckcJewellery from '../assets/images/ckc-jewellers-storefront.png';

import khazanaAccountUi from '../assets/images/khazana-account-ui-showcase.png';
import khazanaNotifyMe from '../assets/images/khazana-pdp-notify-me.png';
import khazanaBlogAndDetail from '../assets/images/khazana-blog-and-detail-reference.jpg';
import khazanaHelpFaqs from '../assets/images/khazana-help-faqs.png';
import khazanaInvestorInformation from '../assets/images/khazana-investor-information.png';

const khazanaJewelleryImages = {
    card: khazanaAccountUi,
    notifyMe: khazanaNotifyMe,
    blogAndDetail: khazanaBlogAndDetail,
    helpFaqs: khazanaHelpFaqs,
    investorInformation: khazanaInvestorInformation
};

const projects = [
    {
        id: 'pothys-swarna-mahal',
        title: 'Pothys Swarna Mahal',
        description: 'A jewellery eCommerce storefront experience with an interactive store locator, helping customers explore stores across India.',
        cardDescription: 'Developed dynamic Store Overview, Store Listing, and Store Details pages using SFCC Page Designer, covering frontend and backend functionality.',
        image: dummyImg,
        imageAlt: 'Pothys Swarna Mahal storefront project preview',
        client: 'Pothys Swarna Mahal',
        year: '2026',
        role: 'SFCC Developer',
        projectUrl: '',
        about: 'Pothys Swarna Mahal is a jewellery retail eCommerce platform developed using Salesforce Commerce Cloud. The project focused on delivering a responsive storefront experience and making it easier for customers to discover stores across different locations in India.',
        clientDetails: 'Pothys Swarna Mahal is a jewellery retail brand with stores across India. The project required a user-friendly store discovery experience where customers could explore store locations, view city-wise store listings and access individual store information.',
        challenges: 'One key challenge was implementing dynamic store information based on the selected city while keeping layouts consistent across screen sizes and navigation smooth between listing and detail views.',
        results: 'Developed responsive Store Overview, Store Listing and Store Details pages with city-based filtering, dynamic store counts and reusable Page Designer components.',
        contributions: [
            'Developed responsive Store Overview, Store Listing and Store Details pages.',
            'Implemented city-based store filtering and dynamic store counts.',
            'Created reusable Page Designer components.',
            'Improved store discovery with responsive layouts and navigation.'
        ],
        gallery: [],
        testimonial: null
    },
    {
        id: 'livpure',
        title: 'Livpure',
        description: 'Customer service and service request experiences for the Livpure eCommerce platform.',
        cardDescription: 'Developed customer service features, including My ACMC Plans, Raise Service Request, Escalate Request, and Lead Form with API integrations.',
        image: dummyImg,
        imageAlt: 'Livpure eCommerce project preview',
        client: 'Livpure',
        year: '',
        role: 'SFCC Developer',
        projectUrl: '',
        about: 'Developed customer service features, including My ACMC Plans, Raise Service Request, Escalate Request, and Lead Form with API integrations.',
        clientDetails: '',
        challenges: '',
        results: '',
        contributions: [],
        gallery: [],
        testimonial: null
    },
    {
        id: 'khazana-jewellery',
        title: 'Khazana Jewellery',
        description: 'A feature-rich jewellery eCommerce storefront with enhanced product, content and customer account experiences.',
        cardDescription: 'Developed PDP Notify Me functionality, reusable Page Designer components, Blog pages, Investor Information, Help & FAQs, My Account features and Order Confirmation functionality using SFRA.',
        image: khazanaJewelleryImages.card,
        imageAlt: 'Khazana Jewellery storefront project preview',
        client: 'Khazana Jewellery',
        year: '2026',
        role: 'SFCC Developer',
        projectUrl: 'https://www.khazanajewellery.com/',
        about: 'Worked on developing and enhancing the Khazana Jewellery eCommerce storefront using Salesforce Commerce Cloud and SFRA. Contributed to customer-facing features, content-driven pages and account management experiences. Developed reusable Page Designer components and implemented responsive interfaces to provide a consistent shopping experience across devices.',
        clientDetails: 'Khazana Jewellery is an established Indian jewellery retail brand founded in 1993 in Chennai. The brand offers a wide range of jewellery collections, including gold, diamond and silver jewellery, combining traditional craftsmanship with contemporary designs. With a strong retail presence across India, Khazana focuses on quality, customer trust and affordable jewellery designs. Its digital storefront enables customers to explore jewellery collections, discover new arrivals and access various customer services.',
        challenges: 'Developing different storefront features while maintaining consistency with the existing SFRA architecture was an important challenge. Implementing product availability notifications, creating reusable Page Designer components and developing content-driven pages required careful handling of dynamic content and responsive layouts. Integrating new functionality with existing customer account and order workflows also required attention to existing storefront behaviour.',
        results: 'Successfully delivered multiple customer-facing storefront features, including PDP Notify Me functionality, Blog Listing and Blog Detail pages, Investor Information and Help & FAQs pages. Enhanced the shopping and account experience through reusable Page Designer components, My Account pages and Order Confirmation functionality. Improved content flexibility and maintained responsive layouts across different devices.',
        contributions: 'Developed Product Detail Page (PDP) Notify Me functionality. Developed Blog Listing and Blog Detail pages. Developed the Investor Information page and Help & FAQs page. Created reusable Page Designer components for flexible content management. Developed the Order Confirmation page with frontend and backend enhancements. Developed My Account pages, including Overview, Personal Information, Address Book and Order History. Configured and managed Content Assets through Salesforce Business Manager. Implemented responsive storefront layouts using ISML, JavaScript, jQuery, HTML and SCSS. Resolved bugs, enhanced existing storefront functionality and collaborated with developers and QA teams to deliver project requirements.',
        gallery: [
            khazanaJewelleryImages.notifyMe,
            khazanaJewelleryImages.blogAndDetail,
            khazanaJewelleryImages.helpFaqs,
            khazanaJewelleryImages.investorInformation
        ],
        testimonial: null
    },
    {
        id: 'crash-club',
        title: 'Crash Club',
        description: 'Responsive and reusable storefront interfaces translated from Figma designs.',
        cardDescription: 'Developed responsive and reusable storefront UI components by translating Figma designs and client requirements into functional interfaces.',
        image: dummyImg,
        imageAlt: 'Crash Club storefront project preview',
        client: 'Crash Club',
        year: '',
        role: 'Frontend Developer',
        projectUrl: '',
        technologies: ['React', 'JavaScript', 'SCSS', 'Figma'],
        about: 'Developed responsive and reusable storefront UI components by translating Figma designs and client requirements into functional interfaces.',
        clientDetails: '',
        challenges: '',
        results: '',
        contributions: [],
        gallery: [],
        testimonial: null
    },
    {
        id: 'ckc-jewellers',
        title: 'CKC Jewellers',
        description: 'Enhanced eCommerce storefront features for showroom visits and pickup.',
        cardDescription: 'Enhanced the eCommerce storefront with Page Designer components, Try at Showroom functionality, and Pick Up from Showroom (BOPIS) integration.',
        image: ckcJewellery,
        imageAlt: 'CKC Jewellers storefront project preview',
        client: 'CKC Jewellers',
        year: '',
        role: 'SFCC Developer',
        projectUrl: '',
        about: 'Enhanced the eCommerce storefront with Page Designer components, Try at Showroom functionality, and Pick Up from Showroom (BOPIS) integration.',
        clientDetails: '',
        challenges: '',
        results: '',
        contributions: [],
        gallery: [],
        testimonial: null
    }
];

export default projects;
