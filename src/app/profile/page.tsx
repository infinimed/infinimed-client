'use client';
import * as Tabs from '@radix-ui/react-tabs';
import * as Avatar from '@radix-ui/react-avatar';
import { ChevronRight } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/lib/hooks';
import { setIsLoggedIn } from '@/lib/features/auth/isLoggedIn';
import { getUser } from '@/services/getUser';
import { IUser } from '@/interfaces/IUser';

type profileProps = object;

const Profile: React.FC<profileProps> = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [user, setUser] = useState<IUser>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getUser()
      .then((res) => res.json())
      .then((res) => {
        setLoading(false);
        setUser(res);
      })
      .catch((e) => {
        setError(e);
      });
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    dispatch(setIsLoggedIn(false));
    router.push('/');
  }
  function handleProfilePictureChange() {
    router.push('./profile/picture-change');
  }

  return (
    <>
      {error && <p className="ui-state">Faced a server error. Please refresh</p>}
      {loading && <p className="ui-state">Fetching User</p>}
      {!loading && user?.first_name && (
        <div className="w-full min-h-[calc(100dvh-56px)] flex flex-col lg:min-h-0 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex justify-center py-6 lg:hidden">
            <Avatar.Root>
              <Avatar.Image
                src={user?.profile_picture}
                alt="profile-pic"
                className="w-24 h-24 object-cover rounded-full"
              ></Avatar.Image>
            </Avatar.Root>
          </div>
          <div className="flex-1 bg-indigo-900 rounded-t-3xl px-4 pt-6 pb-28 flex flex-col gap-4 lg:contents">
            <div className="flex flex-col items-center gap-4 lg:flex-1 lg:max-w-[300px] lg:bg-indigo-900 lg:rounded-2xl lg:p-8">
              <Avatar.Root className="hidden lg:block">
                <Avatar.Image
                  src={user?.profile_picture}
                  alt="profile-pic"
                  className="w-28 h-28 object-cover rounded-full"
                ></Avatar.Image>
              </Avatar.Root>
              <p className="text-white text-[20px] leading-7 font-semibold text-center">
                {`${user?.first_name} ${user?.last_name}`}
              </p>
            </div>
            <Tabs.Root
              className="w-full flex flex-col bg-white rounded-[14px] overflow-hidden lg:flex-[2] lg:max-w-[520px] lg:border lg:border-gray-200"
              defaultValue="tab1"
            >
              <Tabs.List
                className="shrink-0 flex border-b border-gray-200"
                aria-label="Manage your account"
              >
                <Tabs.Trigger
                  className="flex-1 h-12 px-4 bg-white flex items-center justify-center text-[15px] leading-[22px] font-medium text-gray-500 select-none outline-none cursor-pointer data-[state=active]:font-semibold data-[state=active]:text-indigo-900 data-[state=active]:shadow-[inset_0_-2px_0_0_#312e81] focus-visible:bg-gray-50"
                  value="tab1"
                >
                  Address
                </Tabs.Trigger>
                {/* <Tabs.Trigger
                  className="flex-1 h-12 px-4 bg-white flex items-center justify-center text-[15px] leading-[22px] font-medium text-gray-500 select-none outline-none cursor-pointer data-[state=active]:font-semibold data-[state=active]:text-indigo-900 data-[state=active]:shadow-[inset_0_-2px_0_0_#312e81] focus-visible:bg-gray-50"
                  value="tab2"
                >
                  Password
                </Tabs.Trigger> */}
                <Tabs.Trigger
                  className="flex-1 h-12 px-4 bg-white flex items-center justify-center text-[15px] leading-[22px] font-medium text-gray-500 select-none outline-none cursor-pointer data-[state=active]:font-semibold data-[state=active]:text-indigo-900 data-[state=active]:shadow-[inset_0_-2px_0_0_#312e81] focus-visible:bg-gray-50"
                  value="tab3"
                >
                  Account
                </Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content className="p-4 lg:p-5 flex flex-col gap-4 outline-none data-[state=inactive]:hidden" value="tab1">
                <p className="t-body t-muted">
                  Make changes to your account here. Click save when you are
                  done.
                </p>
                <fieldset className="w-full flex flex-col gap-2">
                  <label className="ui-label" htmlFor="name">
                    Address
                  </label>
                  <input
                    className="ui-input"
                    id="address"
                    defaultValue="Pedro Duarte"
                  />
                </fieldset>

                <div className="flex justify-end">
                  <button className="ui-btn ui-btn-sm bg-indigo-900">
                    Save changes
                  </button>
                </div>
              </Tabs.Content>
              <Tabs.Content className="p-4 lg:p-5 flex flex-col gap-4 outline-none data-[state=inactive]:hidden" value="tab2">
                <p className="t-body t-muted">Password</p>
                <fieldset className="w-full flex flex-col gap-2">
                  <label className="ui-label" htmlFor="currentPassword">
                    Current password
                  </label>
                  <input
                    className="ui-input"
                    id="currentPassword"
                    type="password"
                  />
                </fieldset>
                <fieldset className="w-full flex flex-col gap-2">
                  <label className="ui-label" htmlFor="newPassword">
                    New password
                  </label>
                  <input className="ui-input" id="newPassword" type="password" />
                </fieldset>
              </Tabs.Content>
              <Tabs.Content
                className="flex flex-col outline-none data-[state=inactive]:hidden"
                value="tab3"
              >
                <button
                  type="button"
                  onClick={handleProfilePictureChange}
                  className="w-full h-[52px] px-4 flex items-center justify-between gap-3 t-sub font-medium text-left border-b border-gray-200"
                >
                  Change Profile Picture
                  <ChevronRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full h-[52px] px-4 flex items-center justify-between gap-3 t-sub font-medium text-left"
                >
                  Logout
                  <ChevronRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
                {/* <p className="t-body t-muted">
                Delete
              </p> */}
              </Tabs.Content>
            </Tabs.Root>
          </div>
        </div>
      )}
    </>
  );
};
export default Profile;
