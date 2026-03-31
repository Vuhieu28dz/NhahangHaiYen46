import { CalendarArrowDown, ChevronDown, Contact, EggFried, Info, ShoppingCart} from "lucide-react"
import Link from "next/link"


const Nav = [

  {name: "Các món", logo: EggFried, link: "/food", dropDown: "true"},
  {name: "Đặt trước", logo: CalendarArrowDown, link: "/preorder", dropDown: "true"},
  {name: "Giới thiệu", logo: Info, link: "/info", dropDown: "false"},
  {name: "Liên hệ", logo: Contact, link: "/contact", dropDown: "false"},
]



export default function NavBar() {
  return (
    <div className=" fixed w-full h-15 flex items-center justify-between bg-green-900/80 backdrop-blur-lg"> 
    <div>
        <Link href="/">
        <h1 className="font-bold"> Nhà hàng HảiYến 46</h1>
        </Link>
    </div>

    <div className="flex spcace-x-4 text-white">
        {Nav.map((item, key) => (
            <Link href={item.link} key={key} className="flex items-center gap-1">
            <div className="flex items-center space-x-2">
                <item.logo size={15} />
                <h1>{item.name}</h1>
                {item.dropDown === "true" && <ChevronDown size={10} />}
            </div>
            </Link>
        ))}
    </div>

    <div className="flex items-center space-x-4">
        <ShoppingCart />
        <Link href="/auth">
            <button className="bg-green-900 hover:bg-green-800 text-white py-2 px-4 rounded">
                Đăng nhập
            </button>
        </Link>
        
    </div> 
    
    </div>
  )
}