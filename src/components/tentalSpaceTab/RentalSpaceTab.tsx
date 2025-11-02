import { useState, useRef, useEffect } from 'react';
import '/src/assets/styles/RentalSpaceTab.css';
import LeaseSection from '../lease/LeaseSection';
import MaintenanceSection from '../maintenance/MaintenanceSection';
import HistorySection from '../payment/HistorySection';
import PaymentSection from '../payment/PaymentSection';
import QuickActions from '../quickAction/QuickActions';
import ScrollTopButton from '../scrollTopButton/ScrollTopButton';
import TopSections from '../../pages/dashboard/tenantDashboard/TopSections';
const RentalSpaceTab = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Section refs
  const paymentRef = useRef<HTMLDivElement>(null);
  const maintenanceRef = useRef<HTMLDivElement>(null);
  const leaseRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current && containerRef.current) {
      // Scroll relative to the container's scroll position
      const containerTop = containerRef.current.getBoundingClientRect().top;
      const elementTop = ref.current.getBoundingClientRect().top;
      const scrollOffset = elementTop - containerTop + containerRef.current.scrollTop;

      containerRef.current.scrollTo({
        top: scrollOffset,
        behavior: 'smooth',
      });
    }
  }

  useEffect(() => {
    const scrollContainer = containerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => setShowScrollTop(scrollContainer.scrollTop > 100);
    scrollContainer.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="rentalContainer" ref={containerRef}>
      <div className="rentalHeader">
        <h1 className="rentalTitle">Rental Space Tab</h1>
      </div>

      <QuickActions
        onPayNow={() => scrollToSection(paymentRef)}
        // onMaintenance={() => scrollToSection(maintenanceRef)}
        onLease={() => scrollToSection(leaseRef)}
        onHistory={() => scrollToSection(historyRef)}
      />

      <TopSections />
      <PaymentSection ref={paymentRef} />
      <MaintenanceSection ref={maintenanceRef} />
      <LeaseSection ref={leaseRef} leases={[]} />
      <HistorySection ref={historyRef} payments={[]} />

      {showScrollTop && (
        <ScrollTopButton onClick={() => containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })} />
      )}
    </div>
  );
};

export default RentalSpaceTab;
