import React from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Box, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  Divider,
  SvgIconProps
} from '@mui/material';
import {
  AutorenewOutlined,
  PaymentsOutlined,
  SettingsOutlined,
  ArchiveOutlined,
  SecurityOutlined,
  GavelOutlined,
  AccountBalanceWalletOutlined,
  ReceiptLongOutlined,
  CancelOutlined,
  AccessTimeOutlined,
  RuleOutlined,
  ContactMailOutlined,
  CheckCircleOutlined
} from '@mui/icons-material';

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

const PrivacyPolicy: React.FC = () => {
  return (
    <Box className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 pb-24 font-sans">
      <Container maxWidth="lg" className="pt-16">
        {/* Header Section */}
        <Box className="mb-16 py-12 text-center flex flex-col items-center">
          <Typography variant="h2" className="font-black text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
            Privacy Policy <span className="text-indigo-600 dark:text-indigo-400">- MyChallan</span>
          </Typography>
          <Typography
            variant="body1"
            align="center"
            className="text-center text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed text-lg mb-4"
          >
            This Privacy Policy describes how MyChallan (operated by Saptashva Advisory Private Limited, "Company", "we", "our", or "us") collects, uses, discloses, and protects your personal information when you use our platform and services.
          </Typography>
          <Typography variant="caption" align="center" className="text-center text-slate-500 dark:text-slate-400 font-semibold">
            Effective Date: 01 June 2026
          </Typography>
        </Box>

        {/* Intro */}
        <div className="p-8 border-l-4 border-indigo-600 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 rounded-3xl overflow-hidden mb-12">
          <Typography variant="body2" className="text-slate-700 dark:text-slate-200 leading-relaxed">
            By using MyChallan, you agree to the collection and use of information in accordance with this policy. Please read this policy carefully to understand our practices regarding your information.
          </Typography>
        </div>

        {/* 1. Information We Collect */}
        <PolicySection>
          <SectionHeader icon={AccountBalanceWalletOutlined} title="Information We Collect" number={1} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            We may collect the following types of information:
          </Typography>
          <List dense disablePadding>
            <BulletItem text="Personal Information: Name, email address, phone number, vehicle details, and other information you provide when using our services." />
            <BulletItem text="Payment Information: Transaction details, payment method, and billing information when you make payments through our platform." />
            <BulletItem text="Usage Data: Information about how you use our website and services, including IP address, browser type, device information, and access times." />
            <BulletItem text="Cookies & Tracking: We use cookies and similar tracking technologies to enhance your experience and analyze usage patterns." />
          </List>
        </PolicySection>

        {/* 2. How We Use Your Information */}
        <PolicySection>
          <SectionHeader icon={SettingsOutlined} title="How We Use Your Information" number={2} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            We use your information to:
          </Typography>
          <List dense disablePadding>
            <BulletItem text="Provide, operate, and maintain our services." />
            <BulletItem text="Process payments and complete transactions." />
            <BulletItem text="Communicate with you regarding your account, transactions, or support requests." />
            <BulletItem text="Improve our platform, develop new features, and analyze usage." />
            <BulletItem text="Comply with legal obligations and protect our rights." />
          </List>
        </PolicySection>

        {/* 3. How We Share Your Information */}
        <PolicySection>
          <SectionHeader icon={CancelOutlined} title="How We Share Your Information" number={3} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            We may share your information with:
          </Typography>
          <List dense disablePadding>
            <BulletItem text="Service providers and partners who help us deliver our services (such as payment processors, hosting providers, and customer support)." />
            <BulletItem text="Government authorities or law enforcement when required by law or to protect our rights." />
            <BulletItem text="Other parties with your consent or as part of a business transfer (e.g., merger, acquisition)." />
          </List>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            We do not sell your personal information to third parties.
          </Typography>
        </PolicySection>

        {/* 4. Data Security */}
        <PolicySection>
          <SectionHeader icon={SecurityOutlined} title="Data Security" number={4} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
          </Typography>
        </PolicySection>

        {/* 5. Your Rights & Choices */}
        <PolicySection>
          <SectionHeader icon={GavelOutlined} title="Your Rights & Choices" number={5} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            You have the right to:
          </Typography>
          <List dense disablePadding>
            <BulletItem text="Access, update, or correct your personal information." />
            <BulletItem text="Request deletion of your data, subject to legal and operational requirements." />
            <BulletItem text="Opt out of certain communications or withdraw consent where applicable." />
          </List>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
            To exercise your rights, please contact us using the information below.
          </Typography>
        </PolicySection>

        {/* 6. Data Retention */}
        <PolicySection>
          <SectionHeader icon={AccessTimeOutlined} title="Data Retention" number={6} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            We retain your personal information only as long as necessary to fulfill the purposes described in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.
          </Typography>
        </PolicySection>

        {/* 7. Changes to This Policy */}
        <PolicySection>
          <SectionHeader icon={RuleOutlined} title="Changes to This Policy" number={7} />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the effective date above.
          </Typography>
        </PolicySection>

        {/* 8. Contact Information */}
        <PolicySection>
          <SectionHeader icon={ContactMailOutlined} title="Contact Information" number={8} />
          <Typography variant="body2" className="text-slate-600 dark:text-slate-400 mb-4">
            If you have any questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact:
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
                <ListItemText primary="New Delhi - 110020" primaryTypographyProps={{ className: 'text-slate-700 dark:text-slate-300' }} />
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
          <SectionHeader icon={CheckCircleOutlined} title="Consent" />
          <Typography variant="body2" className="text-slate-700 dark:text-slate-300 leading-relaxed">
            By using the MyChallan Platform and services, you acknowledge that you have read, understood, and agreed to this Privacy Policy.
          </Typography>
        </PolicySection>

        {/* Footer Note */}
        <Box className="mt-16 p-8 bg-slate-100 dark:bg-slate-900 border-l-4 border-indigo-600 dark:border-indigo-800 rounded-3xl overflow-hidden text-center">
          <Typography variant="caption" className="text-slate-600 dark:text-slate-400 block mb-2">Last Updated: 01 June 2026</Typography>
          <Typography variant="body2" className="text-slate-700 dark:text-slate-200">
            Please review this Privacy Policy periodically for any updates.
          </Typography>
        </Box>

      </Container>
    </Box>
  );
};

export default PrivacyPolicy;