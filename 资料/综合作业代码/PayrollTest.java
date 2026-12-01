interface Payable {
    double monthlyPay();
    String payslip();
}

abstract class Employee implements Payable {
    private String id, name;
    public Employee(String id, String name) { this.id = id; this.name = name; }
    abstract String category();
    @Override public String payslip() {
        return String.format("%s %s %s %.2f", id, name, category(), monthlyPay());
    }
}

class FullTimeEmployee extends Employee {
    private double baseSalary, bonus;
    public FullTimeEmployee(String id, String name, double baseSalary, double bonus) {
        super(id, name); this.baseSalary = baseSalary; this.bonus = bonus;
    }
    @Override public double monthlyPay() { return baseSalary + bonus; }
    @Override String category() { return "全职"; }
}

class PartTimeEmployee extends Employee {
    private double hourlyRate;
    private int hours;
    public PartTimeEmployee(String id, String name, double hourlyRate, int hours) {
        super(id, name); this.hourlyRate = hourlyRate; this.hours = hours;
    }
    @Override public double monthlyPay() {
        return Math.min(hours, 80) * hourlyRate + Math.max(hours - 80, 0) * hourlyRate * 1.5;
    }
    @Override String category() { return "兼职"; }
}

public class PayrollTest {
    static double total(Payable[] list) {
        double sum = 0;
        for (Payable item : list) sum += item.monthlyPay();
        return sum;
    }
    public static void main(String[] args) {
        Payable[] list = {
            new FullTimeEmployee("E01", "王芳", 8000, 2500),
            new FullTimeEmployee("E02", "孙磊", 7000, 1200),
            new PartTimeEmployee("P01", "赵强", 60, 100)
        };
        Payable highest = list[0];
        for (Payable employee : list) {
            System.out.println(employee.payslip());
            if (employee.monthlyPay() > highest.monthlyPay()) highest = employee;
        }
        System.out.printf("工资总额：%.2f%n", total(list));
        System.out.println("最高工资：" + highest.payslip());
    }
}
