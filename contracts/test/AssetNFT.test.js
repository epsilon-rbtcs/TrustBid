const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AssetNFT", function () {
  const watchURI = "ipfs://QmExampleCID/watch.json";
  const carURI = "ipfs://QmExampleCID/car.json";
  let nft, seller, buyer;

  beforeEach(async function () {
    [, seller, buyer] = await ethers.getSigners();
    nft = await ethers.deployContract("AssetNFT");
    await nft.waitForDeployment();
  });

  it("supports the ERC-721 and ERC-721 metadata interfaces", async function () {
    expect(await nft.supportsInterface("0x80ac58cd")).to.equal(true);
    expect(await nft.supportsInterface("0x5b5e139f")).to.equal(true);
  });

  it("lets a non-deployer mint to another account without approval", async function () {
    const asset = nft.connect(seller);
    expect(await asset.mintAsset.staticCall(buyer.address, watchURI)).to.equal(1);
    await expect(asset.mintAsset(buyer.address, watchURI))
      .to.emit(nft, "Transfer")
      .withArgs(ethers.ZeroAddress, buyer.address, 1)
      .and.to.emit(nft, "AssetMinted")
      .withArgs(1, buyer.address, watchURI);

    expect(await nft.ownerOf(1)).to.equal(buyer.address);
    expect(await nft.balanceOf(buyer.address)).to.equal(1);
    expect(await nft.tokenURI(1)).to.equal(watchURI);
  });

  it("assigns unique IDs across callers even when a URI is reused", async function () {
    await nft.connect(seller).mintAsset(seller.address, watchURI);
    await nft.connect(buyer).mintAsset(buyer.address, carURI);
    await expect(nft.connect(buyer).mintAsset(buyer.address, watchURI))
      .to.emit(nft, "AssetMinted")
      .withArgs(3, buyer.address, watchURI);

    expect(await nft.ownerOf(1)).to.equal(seller.address);
    expect(await nft.ownerOf(2)).to.equal(buyer.address);
    expect(await nft.balanceOf(buyer.address)).to.equal(2);
    expect(await nft.tokenURI(1)).to.equal(watchURI);
    expect(await nft.tokenURI(2)).to.equal(carURI);
    expect(await nft.tokenURI(3)).to.equal(watchURI);
  });

  it("preserves metadata when ownership changes", async function () {
    await nft.connect(seller).mintAsset(seller.address, watchURI);
    await nft.connect(seller).transferFrom(seller.address, buyer.address, 1);
    expect(await nft.ownerOf(1)).to.equal(buyer.address);
    expect(await nft.tokenURI(1)).to.equal(watchURI);
  });

  it("rejects the zero address", async function () {
    await expect(nft.mintAsset(ethers.ZeroAddress, watchURI))
      .to.be.revertedWith("Invalid recipient");
  });

  it("rejects empty metadata without consuming a token ID", async function () {
    await expect(nft.mintAsset(seller.address, ""))
      .to.be.revertedWith("Empty metadataURI");
    await nft.mintAsset(seller.address, carURI);
    expect(await nft.tokenURI(1)).to.equal(carURI);
  });

  it("rejects contracts that cannot receive ERC-721 tokens", async function () {
    const recipient = await nft.getAddress();
    await expect(nft.mintAsset(recipient, watchURI))
      .to.be.revertedWithCustomError(nft, "ERC721InvalidReceiver")
      .withArgs(recipient);
  });

  it("rejects metadata requests for unminted tokens", async function () {
    await expect(nft.tokenURI(1))
      .to.be.revertedWithCustomError(nft, "ERC721NonexistentToken")
      .withArgs(1);
  });
});
