import { Link } from "react-router-dom";

function CategoryList() {
  const categories = [
    "Haircut",
    "Hair Coloring",
    "Facial",
    "Manicure",
    "Pedicure",
    "Bridal Makeup",
    "Massage",
    "Spa",
  ];

  return (
    <div className="flex flex-wrap gap-4 p-4 justify-center">
      {categories.map((cat) => (
        <Link
          key={cat}
          to={`/user/category/${encodeURIComponent(cat)}`}
          className="bg-amber-400 hover:bg-amber-300 px-5 py-2 rounded-full 
                     text-white font-semibold shadow-md"
        >
          {cat}
        </Link>
      ))}
    </div>
  );
}

export default CategoryList;
