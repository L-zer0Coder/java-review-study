public class test{
    static int f(){
        int x=1;
        try{
            x=2;
            return x;
        }finally{
            x=3;
            System.out.print("F");
        }
    }
    public static void main(String[] args){
        System.out.println(f());
    }
}