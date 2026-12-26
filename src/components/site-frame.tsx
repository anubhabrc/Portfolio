import type { ReactNode } from 'react';
import Navbar from './navbar';
import Footer from './footer';
// import Oneko from './oneko';

export default function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      {/* <Oneko /> */}
    </>
  );
}
