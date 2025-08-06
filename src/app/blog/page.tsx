export default function Home() {
	return (
		<main
			className={`bg-[url('/bg2.png')] bg-no-repeat bg-cover bg-size-[90.5%] bg-[#282A36] bg-right flex flex-col justify-center space-y-200 items-center my-auto max-h-screen max-w-screen h-full  m-0 p-0`}
		>
			{/* <h1>or</h1> */}

			<div className="flex justify-between items-center mx-auto w-1/4 links no-underline">
				{/* <a onMouseEnter = {()=>thing(0)} onMouseLeave={() => thing(0)} href="" style = {{color:hover[0]?'#FF79C6':'white'}}>PROJECTS</a>
                <a onMouseEnter = {()=>thing(1)} onMouseLeave={() => thing(1)} href="" style = {{color:hover[1]?'#FF79C6':'white'}}>BLOG</a>
                <a onMouseEnter = {()=>thing(2)} onMouseLeave={() => thing(2)} href="" style = {{color:hover[2]?'#FF79C6':'white'}}>ABOUT</a> */}
			</div>
		</main>
	);
}
