import book1 from './book1.jpg';
import book2 from './book2.jpg';
import book3 from './book3.jpeg';

export function Profile1() {
    return (
        <img
         src={book1} alt='書籍1' width='190' height='200' />
    );
}

export function Profile2() {
    return (
        <img
         src={book2} alt='書籍2' width='150' height='200' />
    );
}

export function Profile3() {
    return (
        <img
         src={book3} alt='書籍3' width='150' height='200' />
    );
}

export default function Gallery(){
    return (
        <section>
            <h1>Amazing scentists</h1>
            <Profile1 />
            <Profile2 />
            <Profile3 />
        </section>
    );
}