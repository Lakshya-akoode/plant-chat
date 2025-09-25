import Link from 'next/link';

export const metadata = {
  title: "Plant Chat® - Plant-Based Wellness Platform",
  description: "Nourishing the Master Regulator: Real-time, evidence-informed guidance on plant-based wellness.",
};

export default function AdminLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}
