import ProfileCard from "../components/profile/ProfileCard";
import PersonalInfo from "../components/profile/PersonalInfo";
import Education from "../components/profile/Education";
import Skills from "../components/profile/Skills";
import CareerGoal from "../components/profile/CareerGoal";
import SocialLinks from "../components/profile/SocialLinks";

import "../styles/css/profile.css";

function Profile(){

    return(

        <div className="profilePage">

            <ProfileCard/>

            <PersonalInfo/>

            <Education/>

            <Skills/>

            <CareerGoal/>

            <SocialLinks/>

        </div>

    );

}

export default Profile;