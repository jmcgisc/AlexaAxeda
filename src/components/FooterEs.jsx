import { NavLink }  from "react-router-dom"; 

import image from "./images/DiamanteLogo.jpeg"

// Icons 
import {FaTiktok, 
        FaFacebook, 
        FaInstagramSquare, 
        FaLinkedin}       from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6";
  
const FooterEs = () => {
  return (
    <footer className="bg-black p-8 xl:p-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-gray-500 pb-8">

        {/* Logo */}
        <div className="w-1/6">
          <a href="#" className="text-2xl font-bold relative p-1 bg-white">
                  <img className=" " src={image} alt="Logotipo Isla Diamante"
                  loading="lazy"/>  
          </a>

        </div>

        {/* Social media */}
        <nav className="flex items-center gap-4">
        </nav>
      </div> 

      {/* 2da Línea Footer */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-   text-center md:text-left">
          Acerca de Isla Diamante 
        </h3>

        <nav className="mt-4 flex flex-col md:flex-row items-center justify-between gap-4">
  
          <p  className="text-primary_isla lg:text-xl lg:mt-4">
            <NavLink  to = "/preguntas" 
                      target="_blank"
            > Preguntas Frecuentes 
            </NavLink>
          </p>

          {/* <p  className="text-primary_isla lg:text-xl lg:mt-4">
            <NavLink 
                      to = "/components/footer/Eventos" 
                      target="_blank"
            > Eventos 
            </NavLink>
          </p> */}

          <p  className="text-primary_isla lg:text-xl lg:mt-4">
            <NavLink  to = "/blog" 
                      target="_blank"
            > Blog
            </NavLink>
          </p> 
          
          
          <p  className="text-primary_isla lg:text-xl lg:mt-4">
            <NavLink  to = "/privacidad" 
                      target="_blank"
            > Política de Privacidad
            </NavLink>
          </p> 

 
          {/* <button  
            onClick={(e) => {
                e.preventDefault();
                window.open('https://eva3d.com/recorridos-virtuales-360/axeda/rosavento/index.htm', '_blank');
                }} 
                className="text-2xl flex items-center justify-start gap-4 py-9 px-20 rounded-xl text-gray-200
                hover:drop-shadow-xl
                " >
{/*                     
                    <RiPlayFill className="bg-primary_isla p-8 rounded-full box-content"/> 
                      Recorrido 360º  */}
          {/* </button> */}

        </nav>
        
      </div>

    </footer>
  );
};

export default FooterEs;