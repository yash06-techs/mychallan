import React from 'react';

import { 
  Container, Typography, Paper, Box, List, ListItem, ListItemIcon, ListItemText, Divider, SvgIconProps 
} from '@mui/material';
import {
  PaymentsOutlined,
  AccountBalanceWalletOutlined,
  CancelOutlined,
  ReceiptLongOutlined,
  AccessTimeOutlined,
  RuleOutlined,
  ContactMailOutlined,
  CheckCircleOutlined
} from '@mui/icons-material';

// SectionHeader, PolicySection, and BulletItem copied from PrivacyPolicy for consistent styling
interface SectionHeaderProps {
  icon: React.ElementType<SvgIconProps>;
  title: string;
  number?: number;
  highlight?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon: Icon, title, number, highlight = false }) => (
  <Box className="flex items-center gap-4 mb-4">
    <Box className={`p-3 rounded-2xl flex items-center justify-center flex-shrink-0 ${
      highlight ? 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300'
    }`}>
      <Icon fontSize="large" />
    </Box>
    <Box>
      {number && (
        <Typography variant="caption" className="text-slate-500 dark:text-slate-400 font-semibold block">
          Section {number}
        </Typography>
      )}
      <Typography variant="h5" className="font-bold text-slate-900 dark:text-slate-100">
        {title}
      </Typography>
    </Box>
  </Box>
);

const PolicySection: React.FC<{ children: React.ReactNode; highlight?: boolean }> = ({ children, highlight = false }) => (
  <div className={`p-6 md:p-8 border-2 rounded-3xl overflow-hidden mb-8 transition-all duration-500 group ${
    highlight
      ? 'border-red-200 bg-red-50/30 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-red-300 dark:border-red-800 dark:bg-red-900/30'
      : 'border-slate-200 bg-white shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900/60'
  }`} style={{ borderRadius: 24 }}>
    {children}
  </div>
);

const BulletItem: React.FC<{ text: string }> = ({ text }) => (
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

const ReturnPolicy: React.FC = () => {
  return (
    <Box className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 pb-24 font-sans">
      <Container maxWidth="lg" className="pt-16">
        <Box className="mb-16 py-12 text-center flex flex-col items-center">
          <Typography variant="h2" className="font-black text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
            Payment, Cancellation &amp; Refund Policy <span className="text-indigo-600 dark:text-indigo-400">- MyChallan</span>
          </Typography>
          <Typography variant="body1" align="center" className="text-center text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed text-lg mb-4">
            This Payment, Cancellation &amp; Refund Policy ("Policy") governs the use of services offered through MyChallan, a platform operated by Saptashva Advisory Private Limited, having its registered office at D-194, First Floor, Okhla Industrial Area, Phase 1, New Delhi – 110020, bearing CIN U85500DL2026PTC464251 (hereinafter referred to as "Company", "we", "our", or "us").
          </Typography>
          <Typography variant="caption" align="center" className="text-center text-slate-500 dark:text-slate-400 font-semibold">
            Effective Date: 01 June 2026
          </Typography>
        </Box>
        <div className="p-8 border-l-4 border-indigo-600 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 rounded-3xl overflow-hidden mb-12">
          <Typography variant="body2" className="text-slate-700 dark:text-slate-200 leading-relaxed">
            By using the Platform and availing our services, you ("User") agree to the terms set out below.
          </Typography>
        </div>

        {/* 1. Payment Policy */}
        <PolicySection>
          <SectionHeader icon={PaymentsOutlined} title="Payment Policy" number={1} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            All payments relating to challan services, including challan penalty amounts, service charges, convenience fees, processing charges, or any other applicable fees, must be paid in full and in advance before the requested service is initiated.
          </Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            The Company may charge a separate service fee for facilitating challan-related services in addition to the challan amount payable to the concerned government authority.
          </Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mt-4 mb-3 font-medium">The User acknowledges and agrees that:</Typography>
          <List dense disablePadding>
            <BulletItem text="Service charges may vary depending on the nature of the service, payment method, processing complexity, location, or associated operational costs." />
            <BulletItem text="The Company reserves the right to revise, modify, increase, decrease, waive, or restructure its service fees at any time without prior notice." />
            <BulletItem text="Unless specifically stated otherwise under this Policy, service fees and convenience charges are non-refundable." />
            <BulletItem text="All payments shall be processed through authorized payment gateways, banking channels, UPI systems, wallets, or third-party payment service providers." />
          </List>
        </PolicySection>

        {/* 2. Convenience Fee */}
        <PolicySection>
          <SectionHeader icon={AccountBalanceWalletOutlined} title="Convenience Fee" number={2} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Any convenience fee, platform fee, processing fee, or administrative charge paid by the User for initiating challan processing, challan contestation, or associated services shall generally be non-refundable irrespective of the outcome of the proceedings, court decision, or challan status.
          </Typography>
        </PolicySection>

        {/* 3. Cancellation Policy */}
        <PolicySection>
          <SectionHeader icon={CancelOutlined} title="Cancellation Policy" number={3} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">Users may request cancellation of a challan service request only if:</Typography>
          <List dense disablePadding>
            <BulletItem text="Payment has been successfully completed." />
            <BulletItem text="The request is raised before substantial processing, submission, or legal action has commenced." />
          </List>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mt-4 mb-3 font-medium">Cancellation requests must be submitted:</Typography>
          <List dense disablePadding>
            <BulletItem text="Within forty-eight (48) hours from the time of payment." />
            <BulletItem text="Through the official support channel, email support, or ticketing system provided on the Platform." />
          </List>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            Since processing activities may commence immediately after payment confirmation, cancellation requests received after the above-mentioned period may not be accepted.
          </Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            The Company reserves the right to approve or reject cancellation requests depending on the status of processing and associated operational activities already undertaken.
          </Typography>
        </PolicySection>

        {/* 4. Refund Policy */}
        <PolicySection>
          <SectionHeader icon={ReceiptLongOutlined} title="Refund Policy" number={4} />

          <Typography variant="h6" className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-3">4.1 Eligibility for Refund</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">A User may be considered eligible for a refund under circumstances including but not limited to:</Typography>
          <List dense disablePadding className="mb-4">
            <BulletItem text="Duplicate or excess payment." />
            <BulletItem text="Failed transactions where payment is debited but service is not initiated." />
            <BulletItem text="Inability of the Company to process or complete the requested challan service within a reasonable period." />
            <BulletItem text="Cancellation approved in accordance with this Policy." />
            <BulletItem text="Any other exceptional circumstance deemed appropriate by the Company." />
          </List>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold block mb-2">
            Refund approval shall be at the sole discretion of the Company.
          </Typography>

          <Divider className="my-4" />

          <Typography variant="h6" className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-3">4.2 Conditions for Refund</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">Refund requests may be considered only if:</Typography>
          <List dense disablePadding className="mb-4">
            <BulletItem text="The request is submitted within forty-eight (48) hours from the date of payment." />
            <BulletItem text="The User provides valid transaction details, payment references, or transaction IDs." />
            <BulletItem text="Processing, filing, or submission before the relevant authority has not already been completed, except where otherwise specifically approved by the Company." />
          </List>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold block mb-2">
            The maximum refund amount payable shall not exceed the amount actually paid by the User for the relevant service.
          </Typography>

          <Divider className="my-4" />

          <Typography variant="h6" className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-3">4.3 Delays and Third-Party Systems</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">The Company shall not be responsible for delays, failures, or errors caused by:</Typography>
          <List dense disablePadding className="mb-4">
            <BulletItem text="Banks or payment gateways." />
            <BulletItem text="Government systems or APIs." />
            <BulletItem text="Court or authority delays." />
            <BulletItem text="Technical issues outside the Company’s reasonable control." />
          </List>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold block mb-2">
            Refund timelines may vary depending on banking and payment partner processes.
          </Typography>

          <Divider className="my-4" />

          <Typography variant="h6" className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-3">4.4 Court or Authority-Related Outcomes</Typography>
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">Where challan resolution or contestation cannot proceed due to:</Typography>
          <List dense disablePadding className="mb-4">
            <BulletItem text="Rejection by a court or authority." />
            <BulletItem text="Requirement of personal appearance." />
            <BulletItem text="Increase in penalty amount." />
            <BulletItem text="Incomplete documentation." />
            <BulletItem text="User non-cooperation." />
            <BulletItem text="Government system restrictions." />
          </List>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            The Company may, at its sole discretion, approve a full, partial, or no refund depending on the facts and stage of processing. All refund decisions made by the Company shall be final and binding.
          </Typography>
        </PolicySection>

        {/* 5. Refund of Differential Penalty Amount */}
        <PolicySection>
          <SectionHeader icon={RuleOutlined} title="Refund of Differential Penalty Amount" number={5} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">In situations where:</Typography>
          <List dense disablePadding>
            <BulletItem text="The User has deposited an estimated or higher challan amount." />
            <BulletItem text="The final penalty imposed by the court or authority is lower than the amount paid." />
          </List>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            The differential amount may be refunded to the User’s original payment source or such other account as permitted by the Company.
          </Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            Such refunds may be processed within approximately ninety (90) working days from receipt of the final order, challan receipt, or official confirmation from the concerned authority.
          </Typography>
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 font-semibold block mt-4">
            No interest or compensation shall accrue on such refundable differential amount.
          </Typography>
        </PolicySection>

        {/* 6. Refund Processing Timeline */}
        <PolicySection>
          <SectionHeader icon={AccessTimeOutlined} title="Refund Processing Timeline" number={6} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-3 font-medium">Once a valid refund request is received:</Typography>
          <List dense disablePadding className="mb-4">
            <BulletItem text="The Company may acknowledge the request within a reasonable period." />
            <BulletItem text="Approved refunds are generally initiated within seven (7) to ten (10) business days." />
            <BulletItem text="Actual credit timelines may depend upon the User’s bank, card issuer, UPI provider, or payment gateway." />
          </List>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Refunds shall ordinarily be credited to the same payment mode used during the original transaction unless otherwise determined by the Company.
          </Typography>
        </PolicySection>

        {/* 7. Limitation of Refund Liability */}
        <PolicySection>
          <SectionHeader icon={RuleOutlined} title="Limitation of Refund Liability" number={7} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            Under no circumstances shall the Company’s refund liability exceed the amount actually paid by the User for the relevant challan service.
          </Typography>
          <Box className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-2xl">
            <Typography variant="body2" className="text-red-900 dark:text-red-300 font-bold">
              The Company shall not be liable for indirect losses, penalties, missed deadlines, legal consequences, or additional costs arising from delayed or unsuccessful challan processing beyond the extent expressly stated in this Policy.
            </Typography>
          </Box>
        </PolicySection>

        {/* 8. Contact Information */}
        <PolicySection>
          <SectionHeader icon={ContactMailOutlined} title="Contact Information" number={8} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4">
            For cancellation requests, refund-related queries, or payment support, users may contact:
          </Typography>
          <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-3xl overflow-hidden">
            <List dense disablePadding>
              <ListItem className="px-0 py-1">
                <ListItemText primary="Saptashva Advisory Private Limited" primaryTypographyProps={{ className: 'text-slate-800 dark:text-slate-200 font-bold' }} />
              </ListItem>
              <ListItem className="px-0 py-1">
                <ListItemText primary="D-194, First Floor," primaryTypographyProps={{ className: 'text-slate-700 dark:text-slate-300' }} />
              </ListItem>
              <ListItem className="px-0 py-1">
                <ListItemText primary="Okhla Industrial Area, Phase 1," primaryTypographyProps={{ className: 'text-slate-700 dark:text-slate-300' }} />
              </ListItem>
              <ListItem className="px-0 py-1">
                <ListItemText primary="New Delhi – 110020" primaryTypographyProps={{ className: 'text-slate-700 dark:text-slate-300' }} />
              </ListItem>
              <ListItem className="px-0 py-1">
                <ListItemText primary="Email: support@mychallans.com" primaryTypographyProps={{ className: 'text-slate-700 dark:text-slate-300' }} />
              </ListItem>
              <ListItem className="px-0 py-1">
                <ListItemText primary="Phone: 8851145535" primaryTypographyProps={{ className: 'text-slate-700 dark:text-slate-300' }} />
              </ListItem>
            </List>
          </div>
        </PolicySection>

        {/* Consent */}
        <PolicySection>
          <SectionHeader icon={CheckCircleOutlined} title="Agreement" />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            By using the MyChallan Platform and availing services, you acknowledge that you have read, understood, and agreed to this Payment, Cancellation & Refund Policy.
          </Typography>
        </PolicySection>
        <Box className="mt-16 p-8 bg-slate-100 dark:bg-slate-900 border-l-4 border-indigo-600 dark:border-indigo-800 rounded-3xl overflow-hidden text-center">
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 block mb-2">Last Updated: 01 June 2026</Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-200">
            Please review this Policy periodically for any updates.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default ReturnPolicy;
