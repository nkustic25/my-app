export function Profile() {
    return (
        <img
         src="https://cdn-next.cybassets.com/media/W1siZiIsIjI1OTY2L3Byb2R1Y3RzLzQzNTQzMDI2LzE3MDE3NTc1OTBfZmNlZjBhZWM3NmY4NWJkZWIzYWYuanBlZyJdLFsicCIsInRodW1iIiwiNjAweDYwMCJdXQ.jpeg?sha=a1bdc8999a05ec9c" width='150' height='200'
         alt='微積分'
        />
    );
}

export default function Gallery(){
    return (
        <section>
            <h1>Amazing scentists</h1>
            <Profile />
            <Profile />
            <Profile />
        </section>
    );
}