import Recommendation from '@/components/Recommendation';
import SelectArea from '@/components/SelectArea';
import ServiceList from '@/components/ServiceList';
import SearchIcon from '@/components/SearchIcon';
import NotificationIcon from '@/components/NotificationIcon';
import SearchBar from '@/components/SearchBar';
import ServiceSliders from '@/components/ServiceSliders';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
import UpcomingAppointment from '@/components/UpcomingAppointment';
import CartIconTopbar from '@/components/CartIconTopbar';
import ProfilePicture from '@/components/ProfilePicture';

export default function Home() {
  return (
    <>
      {/* desktop navbar  */}

      <NavbarTop></NavbarTop>
      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      <div className="ui-main">
        {/* For Mobile */}
        <div className="lg:hidden px-4 pt-3 pb-24 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                <ProfilePicture></ProfilePicture>
                <SelectArea></SelectArea>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <SearchIcon></SearchIcon>
                <CartIconTopbar compact></CartIconTopbar>
                <NotificationIcon></NotificationIcon>
              </div>
            </div>
            <SearchBar></SearchBar>
          </div>
          <Recommendation></Recommendation>
          <UpcomingAppointment></UpcomingAppointment>
          <ServiceList></ServiceList>
          <ServiceSliders></ServiceSliders>
        </div>

        <div className="hidden lg:flex flex-col gap-8">
          <Recommendation></Recommendation>
          <UpcomingAppointment></UpcomingAppointment>
          <ServiceList></ServiceList>

          <ServiceSliders></ServiceSliders>
        </div>
      </div>
    </>
  );
}
