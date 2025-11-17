function productsFilter() {
  const select = document.getElementById('filter-roast');
  const clearBtn = document.getElementById('product-clear');
  const cards = document.querySelectorAll('#product-grid .card');

  function filterProducts(){

    var choice = select.value

    cards.forEach(card=>{
        const roast = card.dataset.roast;

        if(choice==="" || roast===choice){
            card.style.display = "block"; //show it
        }else{
            card.style.display = "none"; //hide it
        }

    });

  }//run the filter when dropdown changes

    select.addEventListener('change', filterProducts);


    //clear the filter and reset the value to "" tjis will display all (block)
  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      select.value = "";
      filterProducts();
    });
  }

    // Show all products when the page first loads
  filterProducts();

}
  document.addEventListener('DOMContentLoaded', function () {
  productsFilter();
});