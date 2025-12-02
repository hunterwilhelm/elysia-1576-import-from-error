async function test() {
  console.log(">>> import from \"elysia/error\" test");
  const errorRes = await fetch("http://localhost:3000/from-error");
  const errorData = await errorRes.text();
  console.log(`Status: ${errorRes.status}`);
  console.log(`Response: ${errorData}`);
  
  console.log("\n>>> import from \"elysia\" test");
  const elysiaRes = await fetch("http://localhost:3000/from-elysia");
  const elysiaData = await elysiaRes.text();
  console.log(`Status: ${elysiaRes.status}`);
  console.log(`Response: ${elysiaData}`);
  
  // Exit with error code if tests fail
  if (errorRes.status !== 400 || elysiaRes.status !== 400) {
    console.error("Tests failed: Expected status 400 for both endpoints");
    process.exit(1);
  }
  
  console.log("\n✅ All tests passed!");
}

test().catch((error) => {
  console.error("Test error:", error);
  process.exit(1);
});

