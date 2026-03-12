import React from "react";

const menuData = {

  noodles: [
    {
      name: "Veg Hakka Noodles",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Chicken Hakka Noodles",
      price: "₹150",
      image: "https://www.whiskaffair.com/wp-content/uploads/2018/03/Chicken-Hakka-Noodles-2-3.jpg"
    },
    {
      name: "Veg Chowmein",
      price: "₹110",
      image: "https://derafarms.com/cdn/shop/files/deraproducts_71.png?v=1719207065"
    },
    {
      name: "Chicken Chowmein",
      price: "₹140",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa"
    }
  ],

  rice: [
    {
      name: "Veg Fried Rice",
      price: "₹130",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
    },
    {
      name: "Chicken Fried Rice",
      price: "₹160",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWFofyoX4PTMn-is_oYuPPdCGg0_sjfpBEUw&s"
    },
    {
      name: "Schezwan Fried Rice",
      price: "₹150",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0"
    }
  ],

  chinese: [
    {
      name: "Paneer Chilli",
      price: "₹170",
      image: "https://www.cookwithmanali.com/wp-content/uploads/2016/01/Chilli-Paneer-Restaurant-Style.jpg"
    },
    {
      name: "Chilli Chicken",
      price: "₹200",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwPUDHhE3WukSnYm-G4SjyW-JHlm9GVhggfw&s"
    },
    {
      name: "Veg Manchurian",
      price: "₹160",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyClLyojdzcTHPvYsGZgpuuJbYavjUYo3OaA&s"
    },
    {
      name: "Chicken Manchurian",
      price: "₹210",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuY5uvZERp64quby8o408wbamB5M_ueDOR7w&s"
    },
    {
      name: "Spring Rolls",
      price: "₹120",
      image: "https://www.licious.in/blog/wp-content/uploads/2022/08/shutterstock_1927938449.jpg"
    }
  ],

  momos: [
    {
      name: "Steamed Momos",
      price: "₹80",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_mCYybqalZiV1k0_jKljQjJUDts8z4tF51A&s"
    },
    {
      name: "Fried Momos",
      price: "₹90",
      image: "https://boliya.in/wp-content/uploads/2025/05/Fried-Momo-Veg.png"
    },
    {
      name: "Tandoori Momos",
      price: "₹120",
      image: "https://www.bigbasket.com/media/uploads/recipe/w-l/4389_2_1.jpg"
    },
    {
      name: "Kurkure Momos",
      price: "₹130",
      image: "https://5.imimg.com/data5/ANDROID/Default/2024/8/446858245/EE/SH/IH/119594808/product-jpeg-500x500.jpg"
    }
  ],

  mainCourse: [
   {
name: "Seasonal Sabji",
category: "Sbji",
price: "₹80",
image: "https://media.istockphoto.com/id/1987660013/photo/saag-aloo-is-a-classic-indian-style-side-dish-featuring-potatoes-fried-in-spices-and-spinach.jpg?s=612x612&w=0&k=20&c=lquUYcTAeDRNaDX53HyranlzFOJMiVc9pLKUF0hyuPY="
},
{
name: "Yellow Dal",
category: "Dal",
price: "₹110",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHxcFUH23Wv8pTJJyFjFeEguphYULLdlHIvQ&s"
},
{
name: "Plain Tarka",
category: "Dal",
price: "₹120",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB4It_jVqAotoQPYzQ8w3wa-_LDkUY9Jvk8w&s"
},

{
name: "Chana Masala",
category: "Veg Curry",
price: "₹120",
image: "https://www.kuchpakrahahai.in/wp-content/uploads/2023/02/Vegan-chana-masala.jpg"
},

{
name: "Aloo Do Jeera",
category: "Veg Curry",
price: "₹140",
image: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/02/Jeera-Aloo-Recipe.jpg"
},

{
name: "Aloo Jeera",
category: "Veg Curry",
price: "₹110",
image: "https://static.toiimg.com/thumb/53540469.cms?width=1200&height=900"
},

{
name: "Aloo Matar",
category: "Veg Curry",
price: "₹140",
image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Punjabi-Aloo-Matar-Recipe.jpg"
},

{
name: "Aloo Gobhi",
category: "Veg curry",
price: "₹140",
image: "https://cdn.indiaphile.info/wp-content/uploads/2023/03/stp-gobi-aloo-matar-9416.jpg?width=1200&crop_gravity=center&aspect_ratio=2:3&q=75"
},

{
name: "Palak Paneer",
category: "Paneer",
price: "₹150",
image: "https://www.chefajaychopra.com/assets/img/recipe/1-1666433552palakpaneer1webp.webp"
},

{
name: "Kadai Paneer",
category: "Paneer",
price: "₹150",
image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/03/Best-Kadai-Paneer-Recipe.jpg"
},

{
name: "Paneer Butter Masala",
category: "Paneer",
price: "₹160",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQef8vSCskP_ZVJ8ASXiEpGC9ExqUhW6CQnuA&s"
},

{
name: "Matar Paneer",
category: "Paneer",
price: "₹160",
image: "https://myblacktree.com/cdn/shop/files/Matar-Paneer-Featured-removebg-preview.png?v=1690959828"
},

{
name: "Mixed Vegetable",
category: "Veg Curry",
price: "₹160",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhFmMGJlfxGvp0zGmsGjUijCWxynckzwvYfQ&s"
},
{
name: "Green Peas Masala",
category: "Veg Curry",
price: "₹160",
image: "https://vanitascorner.com/wp-content/uploads/2023/01/Green-peas-curry.jpg"
},
{
name: "Mushroom Masala",
category: "Veg Mushroom",
price: "₹180",
image: "https://shwetainthekitchen.com/wp-content/uploads/2023/03/mutter-mushroom.jpg"
},
{
name: "Palak Mushroom",
category: "Veg Mushroom",
price: "₹180",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnkbCHFKKlD3Ps6YtkuhKBQ2hSToQgjzLpeA&s"
},
{
name: "Dum Aloo Kashmiri",
category: "Veg Curry",
price: "₹180",
image: "https://binjalsvegkitchen.com/wp-content/uploads/2015/01/Kashmiri-Dum-Aloo-H1.jpg"
},
{
name: "Veg Diwani Handi",
category: "Veg Curry",
price: "₹180",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoB67yMaudoSXEk_2DdRV5Ed5lYT1wkmMfeA&s"
},
{
name: "Methi Malai Matar",
category: "Veg Curry",
price: "₹180",
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvvI4IiBxq0sJcKFSpiDGFZIPFSyov2Bv_aA&s"
},
{
name: "Malai Kofta",
category: "Veg Curry",
price: "₹200",
image: "https://carveyourcraving.com/wp-content/uploads/2021/09/Best-Malai-Kofta-recipe.jpg"
}

]

};

function MenuSection({ title, items }) {
  return (
    <div className="mb-16">

      <h2 className="text-3xl font-bold text-center text-yellow-400 mb-8">
        {title}
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

        {items.map((item, index) => (

          <div
            key={index}
            className="bg-zinc-900 rounded-xl overflow-hidden border border-yellow-500/20
            hover:border-yellow-400 hover:shadow-yellow-500/30 hover:shadow-xl
            transform hover:-translate-y-2 transition duration-300"
          >

            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-4 flex justify-between items-center">
              <h3 className="text-white font-semibold">{item.name}</h3>
              <span className="text-yellow-400 font-bold">{item.price}</span>
            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

function Menu({ search }) {
  const filterItems = (items) => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  };

  return (
    <section id="menu" className="bg-black py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-yellow-400 mb-16 tracking-widest">
          Cubix Cafe Menu
        </h1>

        <MenuSection title="Noodles" items={filterItems(menuData.noodles)} />
        <MenuSection title="Fried Rice" items={filterItems(menuData.rice)} />
        <MenuSection title="Chinese Special" items={filterItems(menuData.chinese)} />
        <MenuSection title="Momos" items={filterItems(menuData.momos)} />
        <MenuSection title="Main Course" items={filterItems(menuData.mainCourse)} />

      </div>

    </section>
  );
}

export default Menu;