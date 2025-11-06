const {expect} = require('chai');
const Mtrx = require('mtrx');

describe ('Matrix addition', ()=> {
    it('should return the correct result for matrix addition', function (){
        let matrix1 = new Mtrx ([[1,2], [3,4]]);
        let matrix2 = new Mtrx ([[2,3], [4,5]]);
        let result = matrix1.add(matrix2);
        expect(result).to.deep.equal([[3,5],[7,9]]);
    })

    it('should return the incorrect result for matrix addition', function (){
        let matrix1 = new Mtrx ([[1,2], [3,4]]);
        let matrix2 = new Mtrx ([[2,3], [4,5]]);
        let result = matrix1.add(matrix2);
        expect(result).not.to.deep.equal([[1,2],[4,5]]);
    })
})

describe ('Matrix Multiplier / Divider', ()=> {
    it('should correctly multiply two matrices (Matrix * Matrix)', () => {
      const m1 = new Mtrx([[1, 2], [3, 4]]);
      const m2 = new Mtrx([[5, 6], [7, 8]]);
      
      const expected = [[19, 22], [43, 50]];

      const result = Mtrx.mul(m1, m2);
      
      expect(result).to.be.an.instanceOf(Mtrx);
      expect(result).to.deep.equal(expected, 'Результат умножения матриц неверный');
    });

    it('should correctly divide a matrix by a scalar (Matrix / Scalar)', () => {
      const m = new Mtrx([[10, 20], [30, 0]]);
      const scalar = 10;
      
      const expected = [[1, 2], [3, 0]];
      
      const result = Mtrx.div(m, scalar);
      
      expect(result).to.be.an.instanceOf(Mtrx);
      expect(result).to.deep.equal(expected, 'Результат деления на скаляр неверный');
    });

    it('should handle division by zero (if it returns NaN or Infinity)', () => {
      const m = new Mtrx([[10, 20]]);
      const scalar = 0;
      
      const result = Mtrx.div(m, scalar);

      const expected = [[Infinity, Infinity]];
      
      expect(result).to.deep.equal(expected, 'Деление на ноль должно давать Infinity');
    });
})

describe ('Matrix constructor', ()=> {
    it('should create an MxN random matrix when called with two number arguments', () => {
        const m = new Mtrx(2, 3);
        expect(m.rows, 2, 'Rows should be 2');
        expect(m.cols, 3, 'Cols should be 3');
        expect(typeof m[0][2], 'number', 'Values should be numbers');
    });

    it('should create a matrix with numeric values', () => {
        
        const m = new Mtrx(2, 2);

        expect(m[0][0], 'Элемент [0][0] должен быть числом').to.be.a('number');
        expect(m[0][1], 'Элемент [0][1] должен быть числом').to.be.a('number');
        expect(m[1][0], 'Элемент [1][0] должен быть числом').to.be.a('number');
        expect(m[1][1], 'Элемент [1][1] должен быть числом').to.be.a('number');
    });

    it('should create a non-empty matrix', () => {
        const m = new Mtrx(3, 4, 1); 

        expect(m).to.be.ok; 
        expect(m).to.be.an.instanceOf(Mtrx); 
        expect(m.rows).to.equal(3); 
        expect(m.cols).to.equal(4); 
    });

})