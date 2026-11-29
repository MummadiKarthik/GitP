import java.util.*;
import java.util.StringJoiner.*;

class Main {
    public static void main(String[] args) {


        StringJoiner s=new StringJoiner();
        s.add("hello");
        s.add("world");
        System.out.println(Arrays.toString(s));
        LinkedList<Integer> list = new LinkedList<>();

        list.add(10);
        list.add(20);
        list.add(30);

        list.addFirst(5);
        list.addLast(40);

        System.out.println(list);

        list.removeFirst();
        list.removeLast();

        System.out.println(list);

        System.out.println(list.getFirst());
        System.out.println(list.getLast());
    }
}
