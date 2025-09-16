import React from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';
// import Categories from '../components/Categories';
import FeaturedWellnessTools from '../components/FeaturedWellnessTools';
import WhyChoose from '../components/WhyChoose';
import MeetMindEase from '../components/MeetMindEase';
import Footer from '../components/Footer';

function HomePage() {
    return (
        <>
            <Header />
            <Banner />
            {/*<Categories />*/}
            <FeaturedWellnessTools />
            <WhyChoose />
            <MeetMindEase />
            <Footer />
        // </>
    );
}

export default HomePage;
