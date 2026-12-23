import React from "react";
import { Link } from "react-router-dom";
import { IconArrowRight } from "@/components/ui/Icons";
import "./Card.css";

interface CardProps {
  imagePath: string;
  title: string;
  description: string;
  to?: string;
}

const cardClassName =
  "collection-card relative block h-80 w-full overflow-hidden rounded-3xl bg-ink shadow-sm transition-all duration-300";

function Card({ imagePath, title, description, to }: CardProps) {
  const content = (
    <>
      <div className="collection-card__media absolute inset-0">
        <img
          src={imagePath}
          className="h-full w-full object-cover"
          alt=""
          loading="lazy"
        />
      </div>
      <div
        className="collection-card__overlay absolute inset-0 bg-linear-to-t from-ink/95 via-ink/55 to-transparent opacity-90 transition-opacity duration-300"
        aria-hidden="true"
      />
      <span
        className="collection-card__arrow absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur-sm"
        aria-hidden="true"
      >
        <IconArrowRight className="h-4 w-4 -rotate-45" />
      </span>
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-sm font-light leading-relaxed text-gray-100">
            {description}
          </p>
        )}
      </div>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`${cardClassName} collection-card--interactive hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1 focus-visible:shadow-xl active:translate-y-0 active:scale-[0.99]`}
      >
        {content}
      </Link>
    );
  }

  return <article className={cardClassName}>{content}</article>;
}

export default Card;
