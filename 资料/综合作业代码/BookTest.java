class Book {
    private String title, author, isbn;
    private double price;
    private int stock;

    public Book(String title, String author, String isbn, double price, int stock) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.price = price;
        this.stock = stock;
    }

    public boolean sell(int n) {
        if (n <= 0 || n > stock) return false;
        stock -= n;
        return true;
    }

    public void discount(double rate) {
        if (rate > 0 && rate <= 1) price *= rate;
    }

    @Override public String toString() {
        return "书名=" + title + ", 作者=" + author + ", ISBN=" + isbn
                + ", 单价=" + price + ", 库存=" + stock;
    }
}

public class BookTest {
    public static void main(String[] args) {
        Book book = new Book("Java 程序设计", "李明", "978-7-111-00001-2", 59.0, 10);
        System.out.println(book);
        System.out.println("卖出 3 本：" + book.sell(3));
        System.out.println("卖出 20 本：" + book.sell(20));
        book.discount(0.8);
        book.discount(1.5);
        System.out.println(book);
    }
}
