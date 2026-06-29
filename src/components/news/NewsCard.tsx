import { Link } from "react-router-dom";
import { CalendarDays, User, ArrowRight } from "lucide-react";

interface NewsCardProps {
  newsId: string;
  title: string;
  description: string;
  date: string;
  image: string;
  author: string;
}

export default function NewsCard({
  newsId,
  title,
  description,
  date,
  image,
  author,
}: NewsCardProps) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      {/* Image */}
      <div className="overflow-hidden h-52 relative">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        {/* Meta */}
        <div className="flex items-center justify-between text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">
          {/* Date */}
          <div className="flex items-center gap-1">
            <CalendarDays size={16} />

            {date}
          </div>

          {/* Author */}
          <div className="flex items-center gap-1">
            <User size={16} />

            {author}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-950 group-hover:text-blue-600 transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mt-2">
          {description}
        </p>

        {/* Button */}
        <div className="mt-auto pt-4 border-t border-gray-50">
          <Link
            to={`/berita/${newsId}`}
            className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors gap-1 group/btn"
          >
            Lihat Detail

            <ArrowRight
              size={16}
              className="group-hover/btn:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}