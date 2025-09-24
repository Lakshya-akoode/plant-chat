import Link from 'next/link';

export const metadata = {
  title: "Plant Chat® - Plant-Based Wellness Platform",
  description: "Nourishing the Master Regulator: Real-time, evidence-informed guidance on plant-based wellness.",
};

export default function AdminLayout({ children }) {
  return (
    <>
      <head>
        <link rel="stylesheet" href="/admin/css/akoode/bootstrap.min.css" />
        <link rel="stylesheet" href="/admin/css/akoode/swiper.min.css" />
        <link rel="stylesheet" href="/admin/css/akoode/fontawesome.css" />
        <link rel="stylesheet" href="/admin/css/akoode/animate.css" />
        <link rel="stylesheet" href="/admin/css/main.css" />
        <link rel="stylesheet" href="/admin/css/dashbord_navitaion.css" />
        <link rel="stylesheet" href="/admin/css/flaticon.css" />
        {/* <link rel="stylesheet" href="/admin/css/dashboard-custom.css" /> */}
      </head>
      {children}
    </>
  );
}
