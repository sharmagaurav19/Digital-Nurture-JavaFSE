import java.util.Arrays;
import java.util.Comparator;

public class SearchTest {

    public static void main(String[] args) {

        Product[] products = {
            new Product(101, "Laptop", "Electronics"),
            new Product(102, "Mouse", "Electronics"),
            new Product(103, "Keyboard", "Electronics"),
            new Product(104, "Shoes", "Fashion"),
            new Product(105, "Watch", "Accessories")
        };

        // Linear Search
        Product linearResult = SearchAlgorithms.linearSearch(products, "Keyboard");

        if (linearResult != null) {
            System.out.println("Linear Search:");
            System.out.println("Product Found: " + linearResult.productName);
        } else {
            System.out.println("Product Not Found");
        }

        // Sort array before Binary Search
        Arrays.sort(products, Comparator.comparing(product -> product.productName));

        // Binary Search
        Product binaryResult = SearchAlgorithms.binarySearch(products, "Keyboard");

        if (binaryResult != null) {
            System.out.println("\nBinary Search:");
            System.out.println("Product Found: " + binaryResult.productName);
        } else {
            System.out.println("Product Not Found");
        }
    }
}