      let ulList = document.querySelectorAll("ul");

      // Should log the element between the two ULs (i.e., the middle <h3>)
      let sibling = ulList[1].previousElementSibling;
      console.log("ulList[1].previousElementSibling:", sibling);

      // Should log the element between the two ULs (same <h3>)
      let sibling1 = ulList[0].nextElementSibling;
      console.log("ulList[0].nextElementSibling:", sibling1);