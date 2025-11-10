import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Image from "next/image";

function CategoryDropdown() {
  const categories = [
    {
      name: "Electronics",
      image: "/logo.png",
      link: "#",
    },
    {
      name: "Clothes",
      image: "/logo.png",
      link: "#",
    },
    {
      name: "Jewellry",
      image: "/logo.png",
      link: "#",
    },
    {
      name: "Furniture",
      image: "/logo.png",
      link: "#",
    },
    {
      name: "Bed Sheets",
      image: "/logo.png",
      link: "#",
    },
  ];

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-[#fe3745] text-xs text-center font-bold p-2 flex items-center justify-center text-white h-full ">
            <div>All categories</div>
          </NavigationMenuTrigger>
          <NavigationMenuContent className="min-w-[200px] rounded-none">
            {categories.map((itm, ind) => (
              <NavigationMenuLink key={ind}>
                <div className="flex gap-2 items-center justify-between cursor-pointer">
                  <Image
                    alt="category"
                    width={50}
                    height={50}
                    className="h-8 w-8 object-cover "
                    src={itm.image}
                  />
                  {itm.name}
                </div>
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export default CategoryDropdown;
