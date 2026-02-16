import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    image: blog1,
    title: "The Future of Cloud Computing in 2026",
    excerpt: "Explore the latest trends shaping cloud infrastructure and how businesses can leverage them.",
  },
  {
    image: blog2,
    title: "How AI is Transforming Software Development",
    excerpt: "From code generation to automated testing, AI is reshaping how we build software.",
  },
  {
    image: blog3,
    title: "Building Scalable Mobile Apps with React Native",
    excerpt: "Best practices for building cross-platform mobile applications that perform at scale.",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Insights</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Latest from Our Blog</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.title} className="glass-card rounded-xl overflow-hidden hover-lift group">
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-foreground mb-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-sm text-primary font-medium cursor-pointer hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
