"use client";

import { useState } from "react";
import ChatWindow from "@/components/workspace/ChatWindow";


export default function Workspace() {


  const [agent, setAgent] = useState("core");



  return (

    <main className="min-h-screen bg-[#050816] text-white">


      <header
        className="
        flex
        h-20
        items-center
        justify-between
        border-b
        border-white/10
        px-8
        "
      >

        <h1
          className="
          text-2xl
          font-black
          tracking-[5px]
          "
        >
          NEXORA
        </h1>


      </header>




      <section
        className="
        grid
        min-h-[calc(100vh-80px)]
        grid-cols-12
        "
      >



        {/* Agent Sidebar */}

        <aside
          className="
          col-span-3
          border-r
          border-white/10
          p-6
          "
        >


          <h2 className="text-xl font-bold">
            AI Agents
          </h2>




          <div className="mt-6 space-y-4">


            <button
              suppressHydrationWarning
              onClick={() => setAgent("core")}
              className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-white/5
              p-4
              text-left
              hover:bg-white/10
              "
            >
              🧠 Core Agent
            </button>




            <button
              suppressHydrationWarning
              onClick={() => setAgent("code")}
              className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-white/5
              p-4
              text-left
              hover:bg-white/10
              "
            >
              💻 Code Agent
            </button>





            <button
              suppressHydrationWarning
              onClick={() => setAgent("research")}
              className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-white/5
              p-4
              text-left
              hover:bg-white/10
              "
            >
              🔍 Research Agent
            </button>





            <button
              suppressHydrationWarning
              onClick={() => setAgent("creative")}
              className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-white/5
              p-4
              text-left
              hover:bg-white/10
              "
            >
              🎨 Creative Agent
            </button>



          </div>


        </aside>






        {/* Chat Area */}

        <section
          className="
          col-span-9
          p-8
          "
        >


          <div
            className="
            h-full
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
            "
          >


            <h2
              className="
              mb-6
              text-3xl
              font-black
              "
            >
              NEXORA Workspace
            </h2>



            <div className="h-[650px]">


              <ChatWindow
                agent={agent}
              />


            </div>


          </div>


        </section>


      </section>


    </main>

  );

}