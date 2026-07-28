const add = require('./stringCalculator');

describe("test de la fonction stringCalculator", () => {

    test('adds empty string to equal 0', () => {
      expect(add("")).toBe(0);
    });

    test ('adds string 1 to equal 1', () => {
        expect(add("1")).toBe(1);
    })

    test ('adds string 1,2 to equal 3', () => {
        expect(add("1,2")).toBe(3);
    })
    
    test ('adds string 1,2,4,9,6 to equal 22', () => {
        expect(add("1,2,4,9,6")).toBe(22);
    })
    
    test ('adds string 1\n2,3 to equal 6', () => {
        expect(add("1\n2,3")).toBe(6);
    })
    
    test('adds string 1,\\n is not ok', () => {
        expect(() => add("1,\n")).toThrow();
    });
    
    test('adds string with different limiters //;\n1;2 to equal 3', () => {
        expect(add("//;\n1;2")).toBe(3);
    });
    
    test('adds string with negative number throw an exception', () => {
        expect(() => add("-1,4,-6")).toThrow();
    });
});