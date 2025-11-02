import FinancialSummary from '../../../components/financial/FinancialSummary';
import MaintenanceStd from '../../../components/maintenance/MaintenanceStd';
import SpaceNumber from '../../../components/space-management/SpaceNumber';
import { financialSummaryData } from '../../../data/financialSummaryData';

const TopSections = () => (
  <div className="top-sections-grid">
    <SpaceNumber />
    <FinancialSummary data={financialSummaryData} />
    <MaintenanceStd />
  </div>
);

export default TopSections;
