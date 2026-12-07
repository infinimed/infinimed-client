'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import { getPastIssues } from '@/services/getPastIssues';
import { IIssueDetails } from '@/interfaces/IIssue';
import Skeleton from '@/components/Skeleton';

type PastOrdersListProps = {
  children?: string;
};

const PastIssuesList: React.FC<PastOrdersListProps> = () => {
  const [issues, setIssues] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    setPage(1);
    getPastIssues(false, page)
      .then((res) => res.json())
      .then((res) => {
        setIssues(res);
        setLoading(false);
      })
      .catch((e) => {
        setLoading(false);
        setError(e);
      });
  }, [page]);

  return (
    <div className="w-full flex flex-col gap-3">
      {loading && (
        <div className="grid gap-3 grid-cols-1 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="card" className="h-48" />
          ))}
        </div>
      )}

      {!loading && issues.length === 0 && (
        <p className="ui-state">There are no past issues</p>
      )}
      {error !== '' && <p className="ui-state">Server Error please refresh</p>}

      {!loading && (
        <div className="grid gap-3 grid-cols-1 lg:grid-cols-3">
          {issues.map((item: IIssueDetails) => {
            const serviceName = item?.service_id?.name ?? '';
            const subCategoryName = item?.service_id?.sub_category?.name ?? '';
            const categoryName =
              item?.service_id?.sub_category?.category_id?.name ?? '';
            const issueHref = `/issue/schedule?issue_id=${encodeURIComponent(
              item._id,
            )}&service_id=${encodeURIComponent(
              item?.service_id?._id ?? '',
            )}&service_name=${encodeURIComponent(
              serviceName,
            )}&sub_category_name=${encodeURIComponent(
              subCategoryName,
            )}&category_name=${encodeURIComponent(categoryName)}`;

            return (
              item.assets.length > 0 && (
                <Link
                  key={item._id}
                  href={issueHref}
                  className="ui-card p-3 flex flex-col gap-3 min-w-0"
                >
                  <div className="grid grid-cols-3 gap-2">
                    {item?.assets.slice(0, 2).map((asset) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={asset}
                        src={asset}
                        height={100}
                        width={100}
                        alt="service-asset"
                        className="w-full h-[100px] rounded-[10px] object-cover"
                      ></img>
                    ))}
                    {item?.assets.length - 2 > 0 && (
                      <div className="h-[100px] rounded-[10px] bg-gray-100 flex items-center justify-center px-1">
                        <p className="t-sub text-center">
                          {`See ${item.assets.length - 2} More`}
                        </p>
                      </div>
                    )}
                  </div>
                  <p className="text-[13px] leading-[18px] font-medium text-gray-500">
                    Uploaded for {serviceName} {subCategoryName} Service
                  </p>
                </Link>

                /* <div className="rounded-full bg-[#283b77] lg:py-0.5 lg:px-2.5 px-1 border border-transparent text-base text-white font-poppins transition-all shadow-lg ">
                  {item.status}
                </div> */
              )
            );
          })}
        </div>
      )}
    </div>
  );
};
export default PastIssuesList;
