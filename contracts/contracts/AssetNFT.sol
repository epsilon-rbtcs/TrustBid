// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

/**
 * @title AssetNFT
 * @notice Each NFT links an auctioned asset to its metadata.
 * For physical assets such as watches and cars, the NFT is a digital claim
 * or receipt and does not automatically grant legal ownership.
 */
contract AssetNFT is ERC721URIStorage {
    uint256 private _nextTokenId;

    /// @notice Emitted when a new asset is minted to its initial owner.
    event AssetMinted(uint256 indexed tokenId, address indexed owner, string metadataURI);

    constructor() ERC721("TrustBid Asset", "TBID") {}

    /// @notice Anyone can mint an asset for themselves or another recipient.
    /// @param to Non-zero address that will receive the NFT.
    /// @param metadataURI Non-empty metadata location, such as ipfs://<CID> pinned via Pinata.
    /// @return tokenId Unique identifier assigned to the new asset, starting at 1.
    function mintAsset(address to, string calldata metadataURI) external returns (uint256 tokenId) {
        require(to != address(0), "Invalid recipient");
        require(bytes(metadataURI).length > 0, "Empty metadataURI");

        tokenId = ++_nextTokenId;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, metadataURI);
        emit AssetMinted(tokenId, to, metadataURI);
    }
}
