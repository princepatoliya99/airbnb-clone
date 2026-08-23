import { Shield, ShieldCheck } from "lucide-react";
import hostLogo from "@/assets/host-logo.png";

const CO_HOSTS = [
  { name: "Sharath", image: "/assets/images/avatars/co1.jpg" },
  { name: "Aman Dev Pahwa", image: "/assets/images/avatars/co2.jpg" },
  { name: "Maria Karen Priyanka", image: "/assets/images/avatars/co3.jpg" },
  { name: "Simran", image: "/assets/images/avatars/rev5.jpeg" },
  { name: "Pallavi", image: "/assets/images/avatars/rev1.jpeg" },
  { name: "Sanyukta", image: "/assets/images/avatars/sanyukta.png" },
  { name: "Shruti", color: "bg-[#F7D9E5] text-[#D13D6B]" },
  { name: "Amisha", color: "bg-[#E7EEF9] text-[#4A73D4]" },
];

const BalloonIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    aria-hidden="true"
    role="presentation"
    focusable="false"
    fill="currentColor"
    {...props}
  >
    <path d="M16 0c5.9 0 11 5.28 11 11 0 4.85-3.23 9.27-9.55 13.28l2.2 2.92a1.13 1.13 0 0 1-.9 1.8H17v3h-2v-3h-1.75a1.13 1.13 0 0 1-.9-1.8l2.14-2.86C8.2 20.92 5 16.46 5 11A11 11 0 0 1 16 0zm0 25.67L15 27h2zM16 2a9 9 0 0 0-9 9c0 4.6 2.72 8.43 8.3 11.5l.38.21.28.14.3-.19c5.62-3.53 8.48-7.24 8.72-11.12l.02-.27V11c0-4.64-4.21-9-9-9z"></path>
  </svg>
);

const GraduationCapIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    aria-hidden="true"
    role="presentation"
    focusable="false"
    fill="currentColor"
    {...props}
  >
    <path d="m31.47 10.12-15-8a1 1 0 0 0-.94 0l-15 8a1 1 0 0 0 0 1.76L4 13.73V23a1 1 0 0 0 .52.88l11 6a1 1 0 0 0 .96 0l11-6A1 1 0 0 0 28 23v-9.27l2-1.06V23h2V11a1 1 0 0 0-.53-.88zM26 22.4l-10 5.45-10-5.45V14.8l9.53 5.08a1 1 0 0 0 .94 0L26 14.8v7.6zm-10-4.54L3.12 11 16 4.13 28.88 11 16 17.87z"></path>
  </svg>
);

export function HostSection() {
  return (
    <section className="mx-auto relative w-[1120px] h-[614px] border-t border-border pt-[48px]">
      <h2 className="mb-[25px] h-[26px] w-[1120px] text-[22px] font-semibold leading-[26px] text-[#222222]">
        Meet your host
      </h2>

      <div className="flex gap-[48px]">
        {/* LEFT COLUMN */}
        <div className="flex w-[340px] shrink-0 flex-col">
          {/* Host Card */}
          <div className="relative h-[261px] w-[340px] shrink-0 rounded-[24px] bg-[#FFFFFF] shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
            {/* Left Side (Image & Name) */}
            <div className="absolute left-0 top-0 flex h-full w-[236px] flex-col items-center justify-center text-center">
              <div className="relative h-[88px] w-[88px]">
                <img
                  src={hostLogo}
                  alt="Mirashya Homes"
                  className="h-full w-full rounded-full object-cover"
                />
                <span className="absolute bottom-0 right-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border-[1.5px] border-white bg-[#FF385C]">
                  <ShieldCheck className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                </span>
              </div>
              <h3 className="mt-2 flex h-[74px] w-[194px] flex-col items-center justify-center text-[30px] font-semibold leading-[37px] tracking-tight text-[#222222]">
                <span>Mirashya</span>
                <span>Homes</span>
              </h3>
              <p className="flex h-[19px] w-[194px] items-center justify-center text-[14px] font-normal leading-[19px] text-[#717171]">
                Host
              </p>
            </div>

            {/* Vertical Divider */}
            <div className="absolute left-[235px] top-[35px] h-[192px] w-[1px] bg-[#DDDDDD]" />

            {/* Right Side Stats */}
            <div className="absolute left-[236px] top-[41px] flex h-[199px] w-[79px] flex-col justify-between">
              <div className="flex flex-col">
                <p className="flex h-[29px] w-[79px] shrink-0 items-center text-[20px] font-medium leading-[29px] text-[#222222]">
                  1,463
                </p>
                <p className="flex h-[17px] w-[79px] shrink-0 items-center text-[14px] font-normal leading-[17px] text-[#222222]">
                  Reviews
                </p>
              </div>
              <div className="h-[1px] w-[79px] bg-[#DDDDDD]" />
              <div className="flex flex-col">
                <p className="flex h-[29px] w-[79px] shrink-0 items-center text-[20px] font-medium leading-[29px] text-[#222222]">
                  4.68<span className="ml-1 text-[16px]">★</span>
                </p>
                <p className="flex h-[17px] w-[79px] shrink-0 items-center text-[14px] font-normal leading-[17px] text-[#222222]">
                  Rating
                </p>
              </div>
              <div className="h-[1px] w-[79px] bg-[#DDDDDD]" />
              <div className="flex flex-col">
                <p className="flex h-[29px] w-[79px] shrink-0 items-center text-[20px] font-medium leading-[29px] text-[#222222]">
                  2
                </p>
                <p className="flex h-[17px] w-[79px] shrink-0 items-center text-[14px] font-normal leading-[17px] text-[#222222]">
                  Years hosting
                </p>
              </div>
            </div>
          </div>

          {/* Personal Details */}
          <div className="mt-[28px] flex h-[62px] w-[340px] shrink-0 flex-col justify-between">
            <div className="flex items-start gap-[16px]">
              <BalloonIcon className="h-[24px] w-[24px] shrink-0 stroke-[1.5]" />
              <span className="text-[16px] font-normal leading-[24px] text-[#222222]">
                Born in the 80s
              </span>
            </div>
            <div className="flex items-start gap-[16px]">
              <GraduationCapIcon className="h-[24px] w-[24px] shrink-0" />
              <span className="text-[16px] font-normal leading-[24px] text-[#222222]">
                Where I went to school: NICMAR GOA
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="relative h-[467px] w-[732px] shrink-0">
          <h3 className="absolute top-0 h-[26px] w-[732px] shrink-0 text-[22px] font-semibold leading-[26px] text-[#222222]">
            Co-Hosts
          </h3>
          <div className="absolute top-[50px] grid w-[732px] grid-cols-[239px_239px_239px] justify-between gap-y-[36px]">
            {CO_HOSTS.map((host) => (
              <div key={host.name} className="flex h-[34px] w-[239px] shrink-0 items-center gap-[12px]">
                {host.image ? (
                  <img
                    src={host.image}
                    alt={host.name}
                    className="h-[34px] w-[34px] shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span
                    className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full ${host.color} text-[14px] font-medium`}
                  >
                    {host.name.charAt(0)}
                  </span>
                )}
                <span className="text-[14px] font-normal text-[#222222]">
                  {host.name}
                </span>
              </div>
            ))}
          </div>

          {/* Host details Section */}
          <div className="absolute top-[254px] h-[213px] w-[732px] shrink-0">
            <h3 className="absolute top-0 h-[26px] w-[732px] shrink-0 text-[22px] font-semibold leading-[26px] text-[#222222]">
              Host details
            </h3>
            
            <div className="absolute top-[45px] flex h-[48px] w-[732px] shrink-0 flex-col justify-between">
              <span className="text-[16px] font-normal leading-[24px] text-[#222222]">
                Response rate: 100%
              </span>
              <span className="text-[16px] font-normal leading-[24px] text-[#222222]">
                Responds within an hour
              </span>
            </div>

            <button className="absolute top-[111px] flex h-[48px] w-[145px] shrink-0 items-center justify-center rounded-[8px] border border-[#222222] bg-[#FFFFFF] text-[16px] font-semibold text-[#222222] transition-colors hover:bg-[#F7F7F7]">
              Message host
            </button>

            <div className="absolute top-[189px] flex h-[24px] w-[732px] shrink-0 items-center gap-[16px]">
              <Shield className="h-[24px] w-[24px] shrink-0 text-[#222222]" strokeWidth={1.5} />
              <p className="text-[16px] text-[#717171]">
                To help protect your payment, always use Airbnb to send money and communicate with
                hosts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
