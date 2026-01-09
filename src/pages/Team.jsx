import React from "react";

const Team = () => {
  return (
    <section className="pb-10 pt-20 dark:bg-dark lg:pb-20 lg:pt-[120px]">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-[60px] max-w-[510px] text-center">
              <span className="mb-2 block text-lg font-semibold text-primary">
                Our Team
              </span>
              <h2 className="mb-3 text-3xl font-bold leading-[1.2] text-dark dark:text-white sm:text-4xl md:text-[40px]">
                Our Awesome Team
              </h2>
              <p className="text-base text-body-color dark:text-dark-6">
                There are many variations of passages of Lorem Ipsum available
                but the majority have suffered alteration in some form.
              </p>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div className="-mx-4 flex flex-wrap justify-center">
          <TeamCard
            name="Coriss Ambady"
            profession="Web Developer"
            imageSrc="https://cdn.tailgrids.com/assets/images/marketing/team/team-01/image-04.jpg"
          />
          <TeamCard
            name="Jane Doe"
            profession="UI Designer"
            imageSrc="https://cdn.tailgrids.com/assets/images/marketing/team/team-01/image-04.jpg"
          />
          <TeamCard
            name="John Smith"
            profession="Marketing Manager"
            imageSrc="https://cdn.tailgrids.com/assets/images/marketing/team/team-01/image-04.jpg"
          />
          <TeamCard
            name="Alice Lee"
            profession="Project Lead"
            imageSrc="https://cdn.tailgrids.com/assets/images/marketing/team/team-01/image-04.jpg"
          />
        </div>
      </div>
    </section>
  );
};

export default Team;

// ✅ Corrected TeamCard component (uses imageSrc)
const TeamCard = ({ imageSrc, name, profession }) => {
  return (
    <div className="w-full px-4 md:w-1/2 xl:w-1/4">
      <div className="mx-auto mb-10 w-full max-w-[370px]">
        <div className="relative overflow-hidden rounded-lg">
          <img src={imageSrc} alt={name} className="w-full" />

          <div className="absolute bottom-5 left-0 w-full text-center">
            <div className="relative mx-5 overflow-hidden rounded-lg bg-white px-3 py-5 dark:bg-dark-2">
              <h3 className="text-base font-semibold text-dark dark:text-white">
                {name}
              </h3>
              <p className="text-xs text-body-color dark:text-dark-6">
                {profession}
              </p>

              {/* Decorative SVG */}
              <div>
                <span className="absolute bottom-0 left-0">
                  <svg
                    width={61}
                    height={30}
                    viewBox="0 0 61 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx={16}
                      cy={45}
                      r={45}
                      fill="#13C296"
                      fillOpacity="0.11"
                    />
                  </svg>
                </span>
                <span className="absolute right-0 top-0">
                  {/* (Keep your full SVG design here) */}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
