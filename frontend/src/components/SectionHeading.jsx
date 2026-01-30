import React from 'react';

const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="mb-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        {subtitle}
      </p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">{title}</h2>
    </div>
  );
};

export default SectionHeading;
