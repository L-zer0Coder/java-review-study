class InsufficientBalanceException extends Exception {
    private final double shortage;
    public InsufficientBalanceException(String message, double shortage) {
        super(message); this.shortage = shortage;
    }
    public double getShortage() { return shortage; }
}

class BankAccount {
    private String owner;
    private double balance;
    public BankAccount(String owner, double balance) { this.owner = owner; this.balance = balance; }
    public double getBalance() { return balance; }
    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("存款金额必须大于 0");
        balance += amount;
    }
    public void withdraw(double amount) throws InsufficientBalanceException {
        if (amount > balance) throw new InsufficientBalanceException("余额不足", amount - balance);
        balance -= amount;
    }
}

public class BankTest {
    public static void main(String[] args) {
        BankAccount account = new BankAccount("陈晨", 500);
        try { account.deposit(300); System.out.println("存款 300 成功"); }
        catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        finally { System.out.println("余额：" + account.getBalance()); }
        try { account.withdraw(200); System.out.println("取款 200 成功"); }
        catch (InsufficientBalanceException e) { System.out.println(e.getMessage() + "，差额：" + e.getShortage()); }
        finally { System.out.println("余额：" + account.getBalance()); }
        try { account.withdraw(1000); System.out.println("取款 1000 成功"); }
        catch (InsufficientBalanceException e) { System.out.println(e.getMessage() + "，差额：" + e.getShortage()); }
        finally { System.out.println("余额：" + account.getBalance()); }
        try { account.deposit(-50); System.out.println("存款成功"); }
        catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        finally { System.out.println("余额：" + account.getBalance()); }
    }
}
