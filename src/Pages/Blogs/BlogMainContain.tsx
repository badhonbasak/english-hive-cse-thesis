import React from "react";
import { Link } from "react-router-dom";

interface BlogItem {
  _id: string;
  image: string;
  uploadedtime: string;
  title: string;
  description: string;
  authorImage: string;
  name: string;
}

interface BlogMainContainProps {
  filterblog: BlogItem[];
}

const BlogMainContain: React.FC<BlogMainContainProps> = ({ filterblog }) => {
  return (
    <div>
      <div className="mb-7 grid md:grid-cols-2 gap-5">
        {filterblog.map((item) => (
          <Link to={`/singleBlogCard/${item._id}`} key={item._id}>
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              className="rounded-md h-52 relative overflow-hidden group cursor-pointer"
              style={{
                boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
              }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 rounded-md"
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              ></div>

              {/* Dark Overlay - increased opacity */}
              <div className="rounded-md absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-all duration-300"></div>

              {/* Content */}
              <div className="text-white relative z-10 flex flex-col gap-1 p-4 space-y-3 h-full">
                <p className="text-sm font-medium drop-shadow-lg">
                  {item.uploadedtime}
                </p>
                <h3 className="text-xl font-bold capitalize drop-shadow-lg">
                  Title: {item.title}
                </h3>
                <p className="text-sm drop-shadow-lg flex-grow">
                  {item.description
                    ? `${item.description.slice(0, 60)} ...`
                    : "No description available"}
                </p>

                <div className="flex gap-3 items-center">
                  <img
                    src={item.authorImage}
                    alt="author image"
                    className="h-11 w-11 rounded-full object-cover border-2 border-white/80 shadow-lg"
                  />
                  <p className="text-lg font-semibold drop-shadow-lg">
                    {item.name ? `${item.name.split(" ")[0]}` : "No Name"}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogMainContain;
