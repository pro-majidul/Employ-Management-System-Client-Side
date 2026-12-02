import { Helmet } from "react-helmet-async";
import Banner from "../../component/service/Banner";
import Faq from "../../component/service/Faq";
import Features from "../../component/service/Features";
import OurService from "../../component/service/OurService";
import RoleShowcase from "../../component/service/RoleShowcase";
import BeforeAfter from "../../component/service/BeforeAfter";
import Security from "../../component/service/Security";
import Testimonial from "../../component/service/Testimonial";
import CallToAction from "../../component/service/CallToAction";

const Home = () => {
    return (
        <>
            <Helmet>
                <title>Employee Management || Home</title>
            </Helmet>
            <Banner></Banner>
            <OurService></OurService>
            <RoleShowcase></RoleShowcase>
            <Features></Features>
            <BeforeAfter></BeforeAfter>
            <Security></Security>
            <Testimonial></Testimonial>
            <Faq></Faq>
            <CallToAction></CallToAction>
        </>
    );
};

export default Home;
