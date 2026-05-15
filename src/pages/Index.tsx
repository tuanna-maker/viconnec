import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import ProblemSolutionSection from "@/components/home/ProblemSolutionSection";
import CoreSolutionsSection from "@/components/home/CoreSolutionsSection";
import SolutionFinder from "@/components/home/SolutionFinder";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import ROICalculator from "@/components/home/ROICalculator";
import EcosystemSection from "@/components/home/EcosystemSection";
import CTASection from "@/components/home/CTASection";

const Index = () => (
  <Layout>
    <HeroSection />
    <ProblemSolutionSection />
    <CoreSolutionsSection />
    <SolutionFinder />
    <ROICalculator />
    <CaseStudiesSection />
    <EcosystemSection />
    <CTASection />
  </Layout>
);

export default Index;
