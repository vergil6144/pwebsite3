"use client";
import React from "react";
import L from "./l";
import Link from "next/link";
import bg from "../../public/bg.png";
import { JetBrains_Mono } from "next/font/google";

export default function Home() {
	const [hover, sethover] = React.useState([false, false, false]);
	console.log(hover);
	const thing = (p: number) => {
		// p is of type number. typescript stuff
		sethover((prev) => {
			//console.log(prev[p])
			const up = [...prev];
			up[p] = !up[p];
			// console.log('sm')
			// console.log(prev[p])

			return up; //if you mutate prev directly instead of copying it into up and changing that react won't re render
			//console.log(prev[p])
		});
	};
	return (
		<main
			className={`flex flex-col justify-center space-y-200 items-center my-auto max-h-screen max-w-screen h-full  m-0 p-0`}
		>
			{/* <h1>or</h1> */}
			<pre
				style={{
					fontFamily: "monospace",
					color: "#FF79C6",
					fontSize: 8 + "px",
					marginBottom: 30 + "px",
				}}
			>
				{L}
			</pre>
			<div className="flex justify-between items-center mx-auto w-1/4 links no-underline">
				{/* <a onMouseEnter = {()=>thing(0)} onMouseLeave={() => thing(0)} href="" style = {{color:hover[0]?'#FF79C6':'white'}}>PROJECTS</a>
                <a onMouseEnter = {()=>thing(1)} onMouseLeave={() => thing(1)} href="" style = {{color:hover[1]?'#FF79C6':'white'}}>BLOG</a>
                <a onMouseEnter = {()=>thing(2)} onMouseLeave={() => thing(2)} href="" style = {{color:hover[2]?'#FF79C6':'white'}}>ABOUT</a> */}
				<Link
					onMouseEnter={() => thing(0)}
					onMouseLeave={() => thing(0)}
					href="/blog"
					style={{
						color: hover[0] ? "#FF79C6" : "white",
					}}
					className="no-underline transition-colors duration-100 ease-in-out"
				>
					PROJECTS
				</Link>
				<Link
					onMouseEnter={() => thing(1)}
					onMouseLeave={() => thing(1)}
					href="/blog"
					style={{ color: hover[1] ? "#FF79C6" : "white" }}
					className="no-underline transition-colors duration-100 ease-in-out"
				>
					BLOG
				</Link>
				<Link
					onMouseEnter={() => thing(2)}
					onMouseLeave={() => thing(2)}
					href="/blog"
					style={{ color: hover[2] ? "#FF79C6" : "white" }}
					className="no-underline font-bold transition-colors duration-100 ease-in-out"
				>
					ABOUT
				</Link>
			</div>
		</main>
	);
}
