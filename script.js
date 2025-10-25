// ax^2 + bx + c = 0

function QuadraticEquation (a,b,c) {

     
      discriminant =  b*b - (4 *a *c )  ;


     if ( discriminant == 0 ) {
         let X0 = (-b) / (2*a)
          console.log( X0);
         
        }
        
        else if( discriminant > 0){
                  let X1 = (-b + Math.sqrt(discriminant)) / (2*a ) ;
                  let X2 = (-b - Math.sqrt(discriminant)) / (2*a ) ;
                  console.log( X1, X2);
                  
                     }

                     else {
                        console.log( 'no solution for this equation');
                        
                     }
}

 console.log(QuadraticEquation (1,1,2 ) )
