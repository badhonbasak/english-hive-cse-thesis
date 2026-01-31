import { useContext, useEffect, useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import BlogMainContain from "./BlogMainContain";
import BlogRightSidebar from "./BlogRightSidebar";
import useBlogData from "../../hooks/useBlogData";
import BlogPost from "./BlogPost";
import { AuthContext } from "../../Providers/AuthProvider";
import SubHeader from "../../Components/SubHeader/SubHeader";
import SearchBlog from "./SearchBlog";

const Blogs = () => {
  const [search, setSearch] = useState("");
  const { blog, loading: isBlogLoading } = useBlogData();
  const { user }: any = useContext(AuthContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Memoized computed values for better performance
  const myBlogs = useMemo(
    () => blog.filter((item: any) => item.email === user?.email),
    [blog, user?.email]
  );

  const sortedBlog = useMemo(
    () =>
      [...blog].sort(
        (a, b) =>
          new Date(b.uploadedtime).getTime() -
          new Date(a.uploadedtime).getTime()
      ),
    [blog]
  );

  const filteredBlog = useMemo(() => {
    if (!search.trim()) return sortedBlog;

    const searchLower = search.toLowerCase();
    return sortedBlog.filter(
      (item) =>
        item?.title?.toLowerCase().includes(searchLower) ||
        item?.name?.toLowerCase().includes(searchLower)
    );
  }, [sortedBlog, search]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const hasMyBlogs = myBlogs.length > 0;

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Blogs | English Hive</title>
      </Helmet>

      <div className="container">
        <SubHeader title="Blog" />

        <div className="flex md:flex-row gap-6 flex-col-reverse items-center justify-between">
          {user && <BlogPost />}
          <SearchBlog handleSearch={handleSearch} />
        </div>

        <div className="md:flex gap-6 mt-8">
          {isBlogLoading ? (
            <p className="text-2xl text-gray-600 text-center my-5 w-full uppercase">
              Loading Blogs...
            </p>
          ) : (
            <div className={hasMyBlogs ? "mx-auto w-[95%]" : "w-full"}>
              <BlogMainContain filterblog={filteredBlog} />
            </div>
          )}

          {hasMyBlogs && (
            <div
              className="md:w-[30%] mx-auto top-10 h-full overflow-auto sticky"
              data-aos="fade-left"
              data-aos-duration="1000"
            >
              <h1 className="text-center text-3xl font-semibold rounded-md py-2 bg-base-200">
                My Blogs
              </h1>
              <BlogRightSidebar items={myBlogs} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
