// import React from 'react';

// const TermsAndConditions: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-4 font-sans">
//       <div className="max-w-4xl mx-auto text-lg shadow-sm rounded-2xl p-8">
//         <h1 className="text-3xl font-bold text-gray-900 mb-6">
//           Terms and Conditions
//         </h1>

//         <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
//           By accessing or using our platform, you agree to comply with and be
//           bound by the following Terms and Conditions. Please read them
//           carefully before using our services.
//         </p>

//         {/* Nature of Service */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             Nature of Service
//           </h2>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>The platform acts as a facilitator and service intermediary.</li>
//             <li>We do not represent any government authority.</li>
//             <li>
//               We assist users in challan discovery, documentation, and
//               settlement coordination only.
//             </li>
//           </ul>
//         </section>

//         {/* User Responsibility */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             User Responsibility
//           </h2>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>
//               Users must provide accurate vehicle details and contact
//               information.
//             </li>
//             <li>
//               The platform is not liable for errors or delays caused by
//               incorrect or incomplete information provided by the user.
//             </li>
//           </ul>
//         </section>

//         {/* Payment & Fees */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             Payment & Fees
//           </h2>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>Service fees are clearly disclosed before payment.</li>
//             <li>
//               Government challan amounts and platform service fees may be
//               charged separately.
//             </li>
//             <li>No hidden charges are applied.</li>
//           </ul>
//         </section>

//         {/* Timelines */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             Timelines
//           </h2>
//           <p className="text-slate-600 dark:text-slate-400 mb-2">
//             Settlement timelines depend on:
//           </p>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>Response time of the concerned authority</li>
//             <li>Nature of the challan</li>
//             <li>Applicable jurisdiction</li>
//           </ul>
//           <p className="text-slate-600 dark:text-slate-400 mt-3">
//             Delays beyond the platform’s control shall not be considered the
//             platform’s responsibility.
//           </p>
//         </section>

//         {/* Limitation & Liability */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             Limitation of Liability
//           </h2>
//           <p className="text-slate-600 dark:text-slate-400 mb-2">
//             The platform is not responsible for:
//           </p>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>Changes in challan amounts by authorities</li>
//             <li>Penalties due to delayed action by the user</li>
//             <li>
//               Legal outcomes beyond the scope of facilitation and coordination
//             </li>
//           </ul>
//         </section>

//         {/* Refund & Cancellation */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             Refund & Cancellation
//           </h2>
//           <p className="text-slate-600 dark:text-slate-400 mb-2">
//             Refunds are applicable only if:
//           </p>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>The service has not been initiated</li>
//             <li>The case is rejected due to a platform-side error</li>
//           </ul>
//           <p className="text-slate-600 dark:text-slate-400 mt-3">
//             No refunds are provided once the case has been submitted to the
//             concerned authority.
//           </p>
//         </section>

//         {/* Governing Law */}
//         <section>
//           <h2 className="text-xl font-semibold text-gray-900 mb-3">
//             Governing Law
//           </h2>
//           <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-2">
//             <li>These terms are governed by the laws of India.</li>
//             <li>
//               Jurisdiction shall lie with the courts of the company’s registered
//               state or city.
//             </li>
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default TermsAndConditions;

import React from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Box, 
  Stack, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  Divider,
  SvgIconProps
} from '@mui/material';
// Named imports for better Vite compatibility
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import VerifiedOutlined from '@mui/icons-material/VerifiedOutlined';
import DesktopMacOutlined from '@mui/icons-material/DesktopMacOutlined';
import GavelOutlined from '@mui/icons-material/GavelOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import PersonOutline from '@mui/icons-material/PersonOutline';
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined';
import AssignmentReturnOutlined from '@mui/icons-material/AssignmentReturnOutlined';
import SecurityOutlined from '@mui/icons-material/SecurityOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import LinkOutlined from '@mui/icons-material/LinkOutlined';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import PrivacyTipOutlined from '@mui/icons-material/PrivacyTipOutlined';
import CopyrightOutlined from '@mui/icons-material/CopyrightOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import BlockOutlined from '@mui/icons-material/BlockOutlined';
import WarningOutlined from '@mui/icons-material/WarningOutlined';
import ThunderstormOutlined from '@mui/icons-material/ThunderstormOutlined';
import BalanceOutlined from '@mui/icons-material/BalanceOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import ContactMailOutlined from '@mui/icons-material/ContactMailOutlined';

interface SectionHeaderProps {
  icon: React.ElementType<SvgIconProps>;
  title: string;
  number?: number;
  highlight?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon: Icon, title, number, highlight = false }) => (
  <Box className="flex items-center gap-4 mb-4">
    <Box className={`p-3 rounded-2xl flex items-center justify-center flex-shrink-0 ${
      highlight 
        ? 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300' 
        : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300'
    }`}>
      <Icon fontSize="large" />
    </Box>
    <Box>
      {number && (
        <Typography variant="caption" className="text-slate-500 dark:text-slate-400 font-semibold block">
          Section {number}
        </Typography>
      )}
      <Typography variant="h5" className="font-extrabold text-slate-900 dark:text-slate-100">
        {title}
      </Typography>
    </Box>
  </Box>
);

const TermSection: React.FC<{ children: React.ReactNode; highlight?: boolean }> = ({ children, highlight = false }) => (
  <div className={`p-6 md:p-8 border-2 rounded-3xl overflow-hidden mb-8 transition-all duration-500 group ${
    highlight 
      ? 'border-red-200 bg-red-50/30 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-red-300 dark:border-red-800 dark:bg-red-900/30' 
      : 'border-slate-200 bg-white shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900/60'
  }`} style={{ borderRadius: 24 }}>
    {children}
  </div>
);

const ListItemContent: React.FC<{ text: string }> = ({ text }) => (
  <ListItem className="px-0 py-2 items-start">
    <ListItemIcon className="min-w-[28px] mt-1 text-indigo-400 dark:text-indigo-300">
      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-300" />
    </ListItemIcon>
    <ListItemText 
      primary={text} 
      primaryTypographyProps={{ variant: 'body2', className: 'text-slate-700 dark:text-slate-200 leading-relaxed' }} 
    />
  </ListItem>
);

const TermsAndConditions: React.FC = () => {
  return (
    <Box className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 pb-24">
      <Container maxWidth="lg" className="pt-16">
        {/* Header Section */}
        <Box className="mb-16 py-12 text-center flex flex-col items-center">
          <Typography variant="h2" className="font-black text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
            <span className="font-black">Terms</span> & <span className="text-indigo-600 dark:text-indigo-400 font-black">Conditions</span>
          </Typography>
          <Typography
            variant="body1"
            align="center"
            className="text-center text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed text-lg mb-4"
          >
            Welcome to MyChallan, a platform owned and operated by Saptashva Advisory Private Limited, a company incorporated under the Companies Act, 2013, having its registered office at D-194, First Floor, Okhla Industrial Area, Phase 1, New Delhi – 110020, bearing CIN U85500DL2026PTC464251 (hereinafter referred to as “Company”, “we”, “our”, or “us”).
          </Typography>
          <Typography variant="caption" align="center" className="text-center text-slate-500 dark:text-slate-400 font-semibold">
            Effective Date: 01 June 2026 | CIN: U85500DL2026PTC464251
          </Typography>
        </Box>

        {/* Intro */}
        <div className="p-8 border-l-4 border-indigo-600 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 rounded-3xl overflow-hidden mb-12">
          <Typography variant="body2" className="text-slate-700 dark:text-slate-200 leading-relaxed">
            These Terms & Conditions govern your access to and use of the MyChallan website, mobile application, software systems, and related services (collectively referred to as the \"Platform\"). By accessing, registering on, or using the Platform and its services, you agree to comply with and be legally bound by these Terms & Conditions and all applicable laws of India.
          </Typography>
        </div>

        {/* 1. Acceptance of Terms */}
        <TermSection>
          <SectionHeader icon={CheckCircleOutlined} title="Acceptance of Terms" number={1} />
          <List dense disablePadding>
            <ListItemContent text="By accessing, registering on, or using the Platform and its services, you agree to comply with and be legally bound by these Terms & Conditions, our Privacy Policy, and all applicable laws of India." />
            <ListItemContent text="If you do not agree with any part of these Terms, you should immediately discontinue use of the Platform." />
            <ListItemContent text="Where you use the Platform on behalf of another person, company, fleet owner, or entity, you represent that you are duly authorized to accept these Terms on their behalf." />
          </List>
        </TermSection>

        {/* 2. Eligibility */}
        <TermSection>
          <SectionHeader icon={VerifiedOutlined} title="Eligibility" number={2} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">You must be at least 18 years of age and legally competent to enter into binding agreements under applicable Indian laws.</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-medium">By using the Platform, you represent and warrant that:</Typography>
          <List dense disablePadding>
            <ListItemContent text="You are legally eligible to enter into this agreement" />
            <ListItemContent text="All information provided by you is accurate and complete" />
            <ListItemContent text="You shall use the Platform only for lawful purposes" />
          </List>
        </TermSection>

        {/* 3. Nature of Services */}
        <TermSection>
          <SectionHeader icon={DesktopMacOutlined} title="Nature of Services" number={3} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-medium">
            MyChallan is a technology-enabled facilitation platform that assists users in relation to traffic challans and associated administrative processes.
          </Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">Our services may include:</Typography>
          <List dense disablePadding>
            <ListItemContent text="Fetching challan details from publicly available government systems or APIs" />
            <ListItemContent text="Facilitating challan payment processing" />
            <ListItemContent text="Assisting users with challan tracking and status updates" />
            <ListItemContent text="Coordinating challan contestation support through authorized channels" />
            <ListItemContent text="Providing operational and customer support services" />
          </List>
          <Box className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-2xl">
            <Typography variant="caption" className="text-amber-900 dark:text-amber-300 font-semibold block">
              ⚠️ The Company reserves the right to add, remove, modify, suspend, or discontinue any service or feature at its sole discretion.
            </Typography>
          </Box>
        </TermSection>

        {/* 4. No Legal Advice */}
        <TermSection highlight>
          <SectionHeader icon={GavelOutlined} title="No Legal Advice" number={4} highlight />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 mb-4 font-medium italic">The User expressly understands and agrees that:</Typography>
          <List dense disablePadding>
            <ListItemContent text="The Company is not a law firm and does not practice law" />
            <ListItemContent text="We do not provide legal advice, legal representation, advocacy, or litigation services" />
            <ListItemContent text="Nothing on the Platform shall be interpreted as professional legal advice" />
            <ListItemContent text="Any legal support, where applicable, may be facilitated through independent third-party professionals" />
            <ListItemContent text="No lawyer-client or attorney-client relationship is created between the User and the Company" />
          </List>
          <Box className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-2xl">
            <Typography variant="caption" className="text-red-900 dark:text-red-300 font-bold">
              Users are advised to independently consult qualified legal professionals wherever necessary.
            </Typography>
          </Box>
        </TermSection>

        {/* 5. User Responsibilities */}
        <TermSection>
          <SectionHeader icon={PersonOutline} title="User Responsibilities" number={5} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">You agree that:</Typography>
          <List dense disablePadding>
            <ListItemContent text="All information, documents, vehicle details, and challan-related information submitted by you shall be true, accurate, and complete" />
            <ListItemContent text="You are solely responsible for verifying challan details before making payments or initiating disputes" />
            <ListItemContent text="You shall not misuse the Platform for unlawful, fraudulent, or unauthorized purposes" />
            <ListItemContent text="You shall promptly provide documents, OTPs, authorizations, or information requested for processing services" />
          </List>
          <Box className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-2xl">
            <Typography variant="caption" className="text-red-900 dark:text-red-300 font-semibold">
              The Company shall not be responsible for losses arising due to inaccurate or incomplete information submitted by the User.
            </Typography>
          </Box>
        </TermSection>

        {/* 6. Challan Information Disclaimer */}
        <TermSection highlight>
          <SectionHeader icon={InfoOutlined} title="Challan Information Disclaimer" number={6} highlight />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 mb-4">
            Challan information displayed on the Platform may be sourced from government portals, APIs, transport databases, courts, or related systems.
          </Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 font-semibold mb-3">The Company:</Typography>
          <List dense disablePadding>
            <ListItemContent text="Does not create or alter challan data" />
            <ListItemContent text="Does not guarantee accuracy, completeness, or real-time availability of such information" />
            <ListItemContent text="Shall not be liable for discrepancies, delays, incorrect challan status, technical failures, or errors originating from government systems or third-party sources" />
          </List>
          <Box className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-2xl">
            <Typography variant="caption" className="text-yellow-900 dark:text-yellow-300 font-semibold">
              ⚡ Users are advised to independently verify challan details wherever required.
            </Typography>
          </Box>
        </TermSection>

        {/* 7. Payments and Service Fees */}
        <TermSection>
          <SectionHeader icon={PaymentsOutlined} title="Payments and Service Fees" number={7} />
          
          <Typography variant="h6" className="font-extrabold text-slate-800 dark:text-slate-200 mt-4 mb-3">7.1 Service Charges</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">Users may be required to pay:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Government challan amounts" />
            <ListItemContent text="Platform service charges" />
            <ListItemContent text="Processing or convenience fees" />
            <ListItemContent text="Applicable taxes and statutory levies" />
          </List>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold">All charges shall be payable upfront unless otherwise specified.</Typography>

          <Divider className="my-4" />

          <Typography variant="h6" className="font-extrabold text-slate-800 dark:text-slate-200 mt-4 mb-3">7.2 Payment Processing</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Payments may be processed through authorized third-party payment gateways, banks, UPI systems, wallets, or financial service providers." />
            <ListItemContent text="The Company does not store sensitive banking information such as card details, CVV numbers, UPI PINs, or passwords." />
          </List>

          <Divider className="my-4" />

          <Typography variant="h6" className="font-extrabold text-slate-800 dark:text-slate-200 mt-4 mb-3">7.3 Non-Refundable Charges</Typography>
          <Box className="p-4 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-2xl">
            <Typography variant="body2" className="text-slate-700 dark:text-slate-300">
              Convenience fees, platform fees, processing charges, or service fees may be non-refundable unless otherwise specifically stated in these Terms.
            </Typography>
          </Box>
        </TermSection>

        {/* 8. Cancellation and Refund Policy */}
        <TermSection>
          <SectionHeader icon={AssignmentReturnOutlined} title="Cancellation and Refund Policy" number={8} />
          
          <Typography variant="h6" className="font-extrabold text-slate-800 dark:text-slate-200 mt-4 mb-3">8.1 Cancellation Requests</Typography>
          <Box className="p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-2xl mb-4">
            <Typography variant="body2" className="text-green-800 dark:text-green-300 font-semibold">
              Cancellation requests may be considered only if:
            </Typography>
            <List dense disablePadding className="mt-2">
              <ListItemContent text="The request is raised within forty-eight (48) hours of payment" />
              <ListItemContent text="Processing or legal submission has not already commenced" />
            </List>
          </Box>

          <Typography variant="h6" className="font-extrabold text-slate-800 dark:text-slate-200 mt-4 mb-3">8.2 Refund Eligibility</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">Refunds may be processed in circumstances such as:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Duplicate payment" />
            <ListItemContent text="Failed transactions" />
            <ListItemContent text="Inability to process the service request within a reasonable time" />
            <ListItemContent text="Any other situation deemed appropriate by the Company" />
          </List>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold">Refund approval shall be at the sole discretion of the Company.</Typography>

          <Divider className="my-4" />

          <Typography variant="h6" className="font-extrabold text-slate-800 dark:text-slate-200 mt-4 mb-3">8.3 Refund Timeline</Typography>
          <Box className="p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-2xl">
            <Typography variant="body2" className="text-slate-700 dark:text-slate-300">
              Approved refunds shall generally be processed within <strong>7–10 business days</strong> to the original mode of payment, subject to banking timelines. The Company shall not be liable for delays caused by payment gateways, banks, government systems, or third-party service providers.
            </Typography>
          </Box>
        </TermSection>

        {/* 9. OTP and Authentication */}
        <TermSection>
          <SectionHeader icon={SecurityOutlined} title="OTP and Authentication" number={9} />
          <List dense disablePadding>
            <ListItemContent text="Certain services may require OTP verification, mobile authentication, or other forms of user validation mandated by government systems or payment partners." />
            <ListItemContent text="The User agrees to provide such authentication details solely for authorized processing purposes." />
            <ListItemContent text="Failure or delay in providing authentication may result in delayed processing, failed transactions, penalties, or inability to complete services." />
            <ListItemContent text="The Company shall make reasonable efforts not to store or misuse OTPs or authentication credentials." />
          </List>
        </TermSection>

        {/* 10. Documents and Authorizations */}
        <TermSection>
          <SectionHeader icon={DescriptionOutlined} title="Documents and Authorizations" number={10} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">The Company may request:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Vehicle documents" />
            <ListItemContent text="Authorization letters" />
            <ListItemContent text="Identity proof" />
            <ListItemContent text="KYC documents" />
            <ListItemContent text="Court-related documents" />
            <ListItemContent text="Other supporting information" />
          </List>
          <Box className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-2xl">
            <Typography variant="body2" className="text-slate-700 dark:text-slate-300">
              <strong>Authorization:</strong> Users authorize the Company to use submitted information strictly for the purpose of processing challan-related services and associated administrative activities. Users remain solely responsible for ensuring authenticity and correctness of submitted documents.
            </Typography>
          </Box>
        </TermSection>

        {/* 11. Third-Party Services */}
        <TermSection>
          <SectionHeader icon={LinkOutlined} title="Third-Party Services" number={11} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">The Platform may integrate or interact with:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Government portals" />
            <ListItemContent text="Courts and tribunals" />
            <ListItemContent text="Payment gateways" />
            <ListItemContent text="Legal professionals" />
            <ListItemContent text="Technology vendors" />
            <ListItemContent text="Communication providers" />
          </List>
          <Box className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-2xl">
            <Typography variant="caption" className="text-red-900 dark:text-red-300 font-semibold">
              The Company shall not be liable for acts, omissions, delays, interruptions, inaccuracies, or failures attributable to third-party systems or service providers.
            </Typography>
          </Box>
        </TermSection>

        {/* 12. Communications and Notifications */}
        <TermSection>
          <SectionHeader icon={NotificationsOutlined} title="Communications and Notifications" number={12} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">By using the Platform, you consent to receiving communications through:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="SMS" />
            <ListItemContent text="WhatsApp" />
            <ListItemContent text="Email" />
            <ListItemContent text="Push notifications" />
            <ListItemContent text="Calls" />
            <ListItemContent text="Other electronic communication channels" />
          </List>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-semibold">Such communications may include:</Typography>
          <List dense disablePadding>
            <ListItemContent text="Transaction alerts" />
            <ListItemContent text="Challan updates" />
            <ListItemContent text="Payment confirmations" />
            <ListItemContent text="Customer support" />
            <ListItemContent text="Promotional and marketing messages" />
          </List>
        </TermSection>

        {/* 13. Privacy and Data Protection */}
        <TermSection>
          <SectionHeader icon={PrivacyTipOutlined} title="Privacy and Data Protection" number={13} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Your use of the Platform is also governed by our Privacy Policy. By using the Platform, you consent to the collection, processing, storage, and use of your information in accordance with our Privacy Policy and applicable laws.
          </Typography>
        </TermSection>

        {/* 14. Intellectual Property */}
        <TermSection>
          <SectionHeader icon={CopyrightOutlined} title="Intellectual Property" number={14} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4 font-semibold">All intellectual property rights relating to the Platform, including:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Software" />
            <ListItemContent text="Branding and logos" />
            <ListItemContent text="Designs and text" />
            <ListItemContent text="Databases and graphics" />
            <ListItemContent text="Features and functionalities" />
          </List>
          <Box className="p-4 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-2xl">
            <Typography variant="body2" className="text-slate-700 dark:text-slate-300">
              shall remain the <strong>exclusive property</strong> of the Company or its licensors. Users shall not copy, reproduce, modify, distribute, reverse engineer, or commercially exploit any part of the Platform without prior written permission.
            </Typography>
          </Box>
        </TermSection>

        {/* 15. Limitation of Liability */}
        <TermSection highlight>
          <SectionHeader icon={WarningAmberOutlined} title="Limitation of Liability" number={15} highlight />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 mb-4 font-semibold">To the fullest extent permitted under applicable law, the Company shall not be liable for:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="Indirect, incidental, special, consequential, or punitive damages" />
            <ListItemContent text="Loss of profits, goodwill, data, revenue, or business opportunity" />
            <ListItemContent text="Government system failures or delays" />
            <ListItemContent text="Court actions or outcomes" />
            <ListItemContent text="Unauthorized access, hacking, cyberattacks, or technical disruptions" />
            <ListItemContent text="Delays caused by third parties or force majeure events" />
          </List>
          <Box className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 rounded-2xl">
            <Typography variant="body2" className="text-red-900 dark:text-red-300 font-bold">
              The Company's aggregate liability shall not exceed the amount actually paid by the User to the Company for the specific service in question.
            </Typography>
          </Box>
        </TermSection>

        {/* 16. Indemnity */}
        <TermSection>
          <SectionHeader icon={ShieldOutlined} title="Indemnity" number={16} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4">
            The User agrees to indemnify and hold harmless the Company, its directors, employees, affiliates, agents, partners, and service providers from and against any claims, liabilities, damages, losses, penalties, costs, or expenses arising from:
          </Typography>
          <List dense disablePadding>
            <ListItemContent text="Breach of these Terms" />
            <ListItemContent text="Submission of false or inaccurate information" />
            <ListItemContent text="Misuse of the Platform" />
            <ListItemContent text="Violation of applicable laws" />
            <ListItemContent text="Disputes relating to challans, vehicles, or user conduct" />
          </List>
        </TermSection>

        {/* 17. Suspension and Termination */}
        <TermSection highlight>
          <SectionHeader icon={BlockOutlined} title="Suspension and Termination" number={17} highlight />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 mb-4 font-semibold">
            The Company reserves the right to suspend, restrict, or terminate user access to the Platform without prior notice if:
          </Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="The User violates these Terms" />
            <ListItemContent text="Fraudulent or suspicious activity is detected" />
            <ListItemContent text="Required information is not provided" />
            <ListItemContent text="Required by law or regulatory authorities" />
          </List>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold">
            Termination shall not affect accrued rights, liabilities, or obligations.
          </Typography>
        </TermSection>

        {/* 18. Disclaimer of Warranties */}
        <TermSection highlight>
          <SectionHeader icon={WarningOutlined} title="Disclaimer of Warranties" number={18} highlight />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 mb-4 font-semibold italic">
            The Platform and services are provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind.
          </Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 mb-4 font-semibold">The Company does not warrant that:</Typography>
          <List dense disablePadding className="mb-4">
            <ListItemContent text="The Platform will be uninterrupted or error-free" />
            <ListItemContent text="Services will always be available" />
            <ListItemContent text="Government systems will function properly" />
            <ListItemContent text="Defects or errors will always be corrected" />
            <ListItemContent text="Information displayed will always be accurate or current" />
          </List>
          <Box className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-2xl">
            <Typography variant="body2" className="text-red-900 dark:text-red-300 font-bold">
              ⚠️ Users use the Platform at their own risk.
            </Typography>
          </Box>
        </TermSection>

        {/* 19. Force Majeure */}
        <TermSection>
          <SectionHeader icon={ThunderstormOutlined} title="Force Majeure" number={19} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4">
            The Company shall not be liable for delays or failures arising due to circumstances beyond its reasonable control, including:
          </Typography>
          <List dense disablePadding>
            <ListItemContent text="Natural disasters" />
            <ListItemContent text="Government actions" />
            <ListItemContent text="Court closures" />
            <ListItemContent text="Internet outages" />
            <ListItemContent text="Cyber incidents" />
            <ListItemContent text="Strikes and technical failures" />
            <ListItemContent text="Pandemic-related disruptions" />
            <ListItemContent text="Third-party system outages" />
          </List>
        </TermSection>

        {/* 20. Governing Law and Jurisdiction */}
        <TermSection>
          <Box className="p-6 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl overflow-hidden text-white">
            <SectionHeader icon={BalanceOutlined} title="Governing Law and Jurisdiction" number={20} />
            <List dense disablePadding className="mt-4">
              <ListItem className="px-0 text-white">
                <ListItemText 
                  primary="These Terms & Conditions shall be governed by and construed in accordance with the laws of India."
                  primaryTypographyProps={{ className: 'text-white' }}
                />
              </ListItem>
              <ListItem className="px-0 text-white">
                <ListItemText 
                  primary="Any disputes arising from or relating to the Platform or services shall be subject to the exclusive jurisdiction of the competent courts at New Delhi, India."
                  primaryTypographyProps={{ className: 'text-white' }}
                />
              </ListItem>
            </List>
          </Box>
        </TermSection>

        {/* 21. Modification of Terms */}
        <TermSection>
          <SectionHeader icon={EditOutlined} title="Modification of Terms" number={21} />
          <List dense disablePadding>
            <ListItemContent text="The Company reserves the right to revise or update these Terms at any time without prior notice." />
            <ListItemContent text="Updated Terms shall become effective immediately upon publication on the Platform." />
            <ListItemContent text="Continued use of the Platform after such changes shall constitute acceptance of the revised Terms." />
          </List>
        </TermSection>

        {/* 22. Severability */}
        <TermSection>
          <SectionHeader icon={AssignmentOutlined} title="Severability" number={22} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 leading-relaxed">
            If any provision of these Terms is held invalid or unenforceable by a competent court, the remaining provisions shall continue in full force and effect.
          </Typography>
        </TermSection>

        {/* 23. Entire Agreement */}
        <TermSection>
          <SectionHeader icon={AssignmentOutlined} title="Entire Agreement" number={23} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 leading-relaxed">
            These Terms, together with the Privacy Policy and any additional policies published on the Platform, constitute the complete agreement between the User and the Company regarding use of the Platform and supersede all prior communications or understandings.
          </Typography>
        </TermSection>

        {/* 24. Contact Information */}
        <TermSection>
          <SectionHeader icon={ContactMailOutlined} title="Contact Information" number={24} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4">
            For any questions, support requests, or grievances regarding these Terms, users may contact:
          </Typography>
          <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-3xl overflow-hidden">
            <Stack spacing={2}>
              <Box>
                <Typography variant="caption" className="text-slate-500 font-semibold block">Company</Typography>
                <Typography variant="body2" className="text-slate-800 dark:text-slate-200 font-bold">Saptashva Advisory Private Limited</Typography>
              </Box>
              <Box>
                <Typography variant="caption" className="text-slate-500 font-semibold block">Address</Typography>
                <Typography variant="body2" className="text-slate-700 dark:text-slate-300">D-194, First Floor, Okhla Industrial Area, Phase 1, New Delhi – 110020</Typography>
              </Box>
              <Box>
                <Typography variant="caption" className="text-slate-500 font-semibold block">CIN</Typography>
                <Typography variant="body2" className="text-slate-700 dark:text-slate-300 font-mono">U85500DL2026PTC464251</Typography>
              </Box>
              <Box>
                <Typography variant="caption" className="text-slate-500 font-semibold block">Email & Phone</Typography>
                <Typography variant="body2" className="text-slate-600 dark:text-slate-400 italic">Contact details available on platform</Typography>
              </Box>
            </Stack>
          </div>
        </TermSection>

        {/* Footer Note */}
        <Box className="mt-16 p-8 bg-slate-100 dark:bg-slate-900 border-l-4 border-indigo-600 dark:border-indigo-800 rounded-3xl overflow-hidden text-center">
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 block mb-2">Last Updated: 01 June 2026</Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-200">
            By using MyChallan, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default TermsAndConditions;
