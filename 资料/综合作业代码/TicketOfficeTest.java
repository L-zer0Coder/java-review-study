class TicketOffice implements Runnable {
    private int tickets = 30;
    private int sold = 0;

    @Override public void run() {
        while (true) {
            synchronized (this) {
                if (tickets == 0) break;
                tickets--;
                sold++;
                System.out.println(Thread.currentThread().getName() + " 卖出第 " + sold + " 号票");
            }
        }
    }
    public int getSold() { return sold; }
}

public class TicketOfficeTest {
    public static void main(String[] args) throws InterruptedException {
        TicketOffice office = new TicketOffice();
        Thread a = new Thread(office, "窗口1");
        Thread b = new Thread(office, "窗口2");
        Thread c = new Thread(office, "窗口3");
        a.start(); b.start(); c.start();
        a.join(); b.join(); c.join();
        System.out.println("售票结束，共售出 " + office.getSold() + " 张");
    }
}
